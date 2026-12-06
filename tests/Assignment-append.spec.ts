import { test } from '@playwright/test';
import fs from 'fs';

test('Append all table data', async ({ page }) => {

    await page.goto(
        'https://datatables.net/examples/core/basic_init/zero_configuration.html'
    );

    fs.writeFileSync('tableData.txt', '');

    const nextButton = page.getByRole('link', { name: 'Next' });

    while (true) {

        const rows = await page.locator('#example tbody tr').all();

        for (const row of rows) {
            const data = (await row.locator('td').allInnerTexts())
                .map(text => text.trim())
                .join(' | ');

            fs.appendFileSync('tableData.txt', data + '\n');
        }

        // Next disabled છે કે નહીં
        if (await nextButton.getAttribute('aria-disabled') === 'true') {
            break;
        }

        await nextButton.click();

        // આગળના page નો data load થાય ત્યાં સુધી રાહ જુઓ
        await page.waitForTimeout(500);
    }

    console.log('All pages data saved!');
});