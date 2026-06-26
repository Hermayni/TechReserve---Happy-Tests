import { test, expect, type Locator } from '@playwright/test';

test.use({
  viewport: {
    height: 800,
    width: 1520
  }
});

test('Create and verify a random staff task', async ({ page }) => {
  type DropdownOption = {
    value: string;
    label: string;
  };

  const randomItem = <T>(items: T[]): T => {
    return items[Math.floor(Math.random() * items.length)];
  };

  const formatDateTimeLocal = (date: Date) => {
    const pad = (number: number) => String(number).padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  };

  // Waits for live database options to load into a dropdown.
  const getLiveOptions = async (
    select: Locator,
    fieldName: string
  ): Promise<DropdownOption[]> => {
    await expect(select, `${fieldName} dropdown was not found.`).toBeVisible();

    for (let attempt = 0; attempt < 20; attempt++) {
      const options = await select.locator('option').evaluateAll((elements) =>
        elements
          .map((element) => {
            const option = element as HTMLOptionElement;

            return {
              value: option.value.trim(),
              label: option.textContent?.trim() ?? '',
              disabled: option.disabled
            };
          })
          .filter((option) => {
            const label = option.label.toLowerCase();

            return (
              option.value !== '' &&
              !option.disabled &&
              !label.includes('select') &&
              !label.includes('choose') &&
              !label.includes('please select')
            );
          })
          .map((option) => ({
            value: option.value,
            label: option.label
          }))
      );

      if (options.length > 0) {
        return options;
      }

      await page.waitForTimeout(500);
    }

    throw new Error(
      `${fieldName} dropdown has no usable options. Check whether the database has available staff or reservations.`
    );
  };

  const selectRandomOption = async (
    select: Locator,
    fieldName: string,
    filterOptions?: (option: DropdownOption) => boolean
  ) => {
    const allOptions = await getLiveOptions(select, fieldName);

    const allowedOptions = filterOptions
      ? allOptions.filter(filterOptions)
      : allOptions;

    expect(
      allowedOptions.length,
      `${fieldName} dropdown has no valid selectable options.`
    ).toBeGreaterThan(0);

    const selectedOption = randomItem(allowedOptions);

    await select.selectOption(selectedOption.value);

    await expect(select).toHaveValue(selectedOption.value);

    return selectedOption;
  };

  const getFirstVisibleSelect = async (
    fieldName: string,
    possibleLocators: Locator[]
  ) => {
    for (const locator of possibleLocators) {
      const candidate = locator.first();

      if (
        (await candidate.count()) > 0 &&
        (await candidate.isVisible().catch(() => false))
      ) {
        return candidate;
      }
    }

    throw new Error(`${fieldName} dropdown could not be found.`);
  };

  const taskNames = [
    'Venue Preparation',
    'Equipment Setup',
    'Room Inspection',
    'Reservation Coordination',
    'Event Readiness Check',
    'Facility Arrangement',
    'Equipment Delivery',
    'Venue Cleanup',
    'Post-Event Inspection',
    'Resource Preparation'
  ];

  const descriptions = [
    'Prepare the venue and required equipment before the reservation.',
    'Inspect the assigned area and ensure all requested resources are available.',
    'Coordinate with the assigned staff member for the reservation requirements.',
    'Check the room setup, seating arrangement, and equipment condition.',
    'Ensure all requested materials are ready before the event starts.'
  ];

  // Unique task name each run
  const uniqueNumber = `${Date.now()}${Math.floor(Math.random() * 1000)}`
    .slice(-9);

  const taskName = `${randomItem(taskNames)} - ${uniqueNumber}`;
  const description = randomItem(descriptions);

  // Due date: 1 to 7 days from today, 8 AM to 4 PM
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + Math.floor(Math.random() * 7) + 1);
  dueDate.setHours(Math.floor(Math.random() * 9) + 8, 0, 0, 0);

  await page.goto('https://techreserve.farahkenawy.codes/');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page
    .getByRole('textbox', { name: 'Email address' })
    .fill('smmojica@fit.edu.ph');

  await page
    .getByRole('textbox', { name: 'Password Show password' })
    .fill('Mojica17!');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('link', { name: 'Task Assignments' }).click();
  await page.getByRole('button', { name: '+ Assign Task' }).click();

  await page.getByRole('textbox', { name: 'Task Name' }).fill(taskName);

  await page
    .getByRole('textbox', { name: 'Description' })
    .fill(description);

  // Finds Task Type dropdown through its Preparation option.
  const taskTypeSelect = await getFirstVisibleSelect('Task Type', [
    page.getByLabel(/task type/i),
    page.locator('select:visible').filter({ hasText: 'Preparation' })
  ]);

  const selectedTaskType = await selectRandomOption(
    taskTypeSelect,
    'Task Type',
    (option) => {
      const label = option.label.toLowerCase();

      return label === 'preparation' || label === 'reservation';
    }
  );

  // Exact locators from your Playwright Codegen.
  // These options come from the database and update with the system.
  const reservationSelect = page.getByLabel('ReservationSelect');

  const selectedReservation = await selectRandomOption(
    reservationSelect,
    'Reservation'
  );

  const staffSelect = page.getByLabel('Assigned StaffSelect');

  const selectedStaff = await selectRandomOption(
    staffSelect,
    'Assigned Staff'
  );

  // Finds Status dropdown through its Pending option.
  const statusSelect = await getFirstVisibleSelect('Status', [
    page.getByLabel(/status/i),
    page.locator('select:visible').filter({ hasText: 'Pending' })
  ]);

  // Uses an open status only. Completed/cancelled tasks may disappear
  // from the active task list immediately after creation.
  const selectedStatus = await selectRandomOption(
    statusSelect,
    'Status',
    (option) => {
      const label = option.label.toLowerCase();

      return (
        !label.includes('completed') &&
        !label.includes('cancelled') &&
        !label.includes('canceled') &&
        !label.includes('rejected')
      );
    }
  );

  await page
    .getByRole('textbox', { name: 'Due Date' })
    .fill(formatDateTimeLocal(dueDate));

  console.log('Generated Task Assignment:', {
    taskName,
    description,
    taskType: selectedTaskType.label,
    reservation: selectedReservation.label,
    assignedStaff: selectedStaff.label,
    dueDate: formatDateTimeLocal(dueDate),
    status: selectedStatus.label
  });

  const createButton = page.getByRole('button', {
    name: /^Create$/i
  });

  await expect(createButton).toBeEnabled();

  // Watches for the task-creation API request.
  const createTaskResponse = page
    .waitForResponse(
      (response) => {
        const method = response.request().method();
        const url = response.url().toLowerCase();

        return (
          ['POST', 'PUT', 'PATCH'].includes(method) &&
          (url.includes('task') || url.includes('assignment'))
        );
      },
      { timeout: 10000 }
    )
    .catch(() => null);

  await createButton.click();

  const response = await createTaskResponse;

  // If the site made a task API request, it must be successful.
  if (response) {
    expect(
      response.ok(),
      `Task API request failed. Status: ${response.status()} | URL: ${response.url()}`
    ).toBeTruthy();
  }

  // Wait for the generated task to appear after creation.
  let taskWasVisible = false;

  try {
    await expect(
      page.getByText(taskName, { exact: true })
    ).toBeVisible({ timeout: 10000 });

    taskWasVisible = true;
  } catch {
    taskWasVisible = false;
  }

  // Reload to prove that the task was actually saved in the database,
  // not merely displayed temporarily in the modal.
  if (!taskWasVisible) {
    await page.reload();

    await page.getByRole('link', { name: 'Task Assignments' }).click();

    await expect(
      page.getByText(taskName, { exact: true })
    ).toBeVisible({ timeout: 15000 });
  }

  console.log(`Task successfully created and found: ${taskName}`);
});