# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testwww209.spec.js >> test
- Location: tests\testwww209.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
TimeoutError: locator.click: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'COMPUTERS', exact: true })
    - locator resolved to <a href="/en/Computers/List">COMPUTERS</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - click action done
    - waiting for scheduled navigations to finish

```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - img "Feedback" [ref=f4e3]
  - navigation [ref=f4e4]:
    - generic [ref=f4e5]:
      - generic [ref=f4e6]: BHASKAR 25 AUG26 CLOUD
      - list [ref=f4e9]:
        - listitem [ref=f4e10]:
          - generic [ref=f4e11]:
            - generic [ref=f4e12]: 
            - textbox "Search" [ref=f4e13]
            - link "" [ref=f4e14] [cursor=pointer]:
              - /url: "#"
            - text: 
        - listitem [ref=f4e17]:
          - link [ref=f4e18] [cursor=pointer]:
            - /url: /en/Home/InstallServices
            - generic [ref=f4e19]:
              - generic [aria-hidden] [ref=f4e20]: 
              - text: Download Agent
        - listitem [ref=f4e21]:
          - generic [ref=f4e22] [cursor=pointer]: Bhaskar 25 Aug26 Cloud Site
        - listitem [ref=f4e25]:
          - generic "Nikhil@sharklasers.com" [ref=f4e27] [cursor=pointer]
    - generic [ref=f4e30]:
      - list [ref=f4e31]:
        - listitem [ref=f4e32]:
          - link [ref=f4e33] [cursor=pointer]:
            - /url: /en/Home/Dashboard
        - listitem [ref=f4e43]:
          - link "COMPUTERS" [ref=f4e44] [cursor=pointer]:
            - /url: /en/Computers/List
        - listitem [ref=f4e45]:
          - link "GROUPS" [ref=f4e46] [cursor=pointer]:
            - /url: /en/Group/List
        - listitem [ref=f4e47]:
          - link "POLICIES" [ref=f4e48] [cursor=pointer]:
            - /url: /en/Policy/List
        - listitem [ref=f4e50]:
          - link "APPLICATIONS" [ref=f4e51] [cursor=pointer]:
            - /url: /NU/Dashboard/Applications
        - listitem [ref=f4e52]:
          - link "WINDOWS UPDATES Ultimate" [ref=f4e53] [cursor=pointer]:
            - /url: /NU/Dashboard/WindowsUpdates
            - text: WINDOWS UPDATES
            - generic [ref=f4e54]: Ultimate
        - listitem [ref=f4e55]:
          - link "IMAGING Ultimate" [ref=f4e56] [cursor=pointer]:
            - /url: /NU/Dashboard/Imaging
            - text: IMAGING
            - generic [ref=f4e57]: Ultimate
        - listitem [ref=f4e58]:
          - link "INVENTORY Ultimate" [ref=f4e59] [cursor=pointer]:
            - /url: /NU/Dashboard/Inventory
            - text: INVENTORY
            - generic [ref=f4e60]: Ultimate
        - listitem [ref=f4e62]:
          - link "TICKETS Ultimate" [ref=f4e63] [cursor=pointer]:
            - /url: /NU/Dashboard/Tickets
            - text: TICKETS
            - generic [ref=f4e64]: Ultimate
        - listitem [ref=f4e65]:
          - link "INSIGHT" [ref=f4e66] [cursor=pointer]:
            - /url: /NU/Dashboard/Insight
        - listitem [ref=f4e68]:
          - link "DEEP FREEZE ON DEMAND" [ref=f4e69] [cursor=pointer]:
            - /url: /en/DeepFreezeonDemand/List
        - listitem [ref=f4e71]:
          - link "USAGE STATS" [ref=f4e72] [cursor=pointer]:
            - /url: /en/UsageStats/Dashboard
        - listitem [ref=f4e74]:
          - link "MDM" [ref=f4e75] [cursor=pointer]:
            - /url: /en/MDM/Dashboard
        - listitem [ref=f4e77]:
          - link "REPORTS" [ref=f4e78] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f4e80]:
          - generic [ref=f4e81]: OTHERS
      - list [ref=f4e83]:
        - listitem [ref=f4e84]:
          - generic "Notifications" [ref=f4e85] [cursor=pointer]
        - listitem [ref=f4e86]:
          - link "Task Status" [ref=f4e87] [cursor=pointer]:
            - /url: /en/TaskStatus/List?Computer
        - listitem [ref=f4e89]:
          - link "Tags Management" [ref=f4e90] [cursor=pointer]:
            - /url: /en/Tags/TagsManagement
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://www209.faronicsbeta.com/en/Account/Login');
  5  |   await page.getByRole('textbox', { name: 'Email' }).click();
  6  |   await page.getByRole('textbox', { name: 'Email' }).fill('nikhil@sharklasers.com');
  7  |   await page.getByRole('button', { name: 'Next' }).click();
  8  |   await page.getByRole('textbox', { name: 'Password' }).click();
  9  |   await page.getByRole('textbox', { name: 'Password' }).fill('Nikhil@123');
  10 |   await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  11 |   await page.getByRole('textbox', { name: 'Password' }).click();
  12 |   await page.getByRole('textbox', { name: 'Password' }).fill('Aloha@123');
  13 |   await page.getByRole('button', { name: 'SIGN IN' }).click();
> 14 |   await page.getByRole('link', { name: 'COMPUTERS', exact: true }).click();
     |                                                                    ^ TimeoutError: locator.click: Timeout 10000ms exceeded.
  15 | });
```