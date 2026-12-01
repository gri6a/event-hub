import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Discover & Book Amazing Events', level: 1 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
