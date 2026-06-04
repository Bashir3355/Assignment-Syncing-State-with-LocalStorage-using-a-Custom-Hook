Syncing State with LocalStorage using a Custom Hook

This project uses a custom React hook called useLocalStorage.

The hook works like useState, but it also saves the value in the browser's localStorage. This allows the selected theme to stay saved even after refreshing the page.

Features:
- Custom hook named useLocalStorage
- Uses useState to store data
- Uses useEffect to save data
- Uses localStorage to remember the theme
- Light mode and dark mode toggle
- Theme remains saved after refresh

How to Run:
1. Install dependencies:
npm install

2. Start the project:
npm run dev

3. Open the local host link in the browser.

Test Cases:
1. Click the button to switch from light mode to dark mode.
2. Click the button again to switch from dark mode to light mode.
3. Refresh the page and confirm the selected theme is still saved.
4. Close and reopen the browser tab and confirm the theme remains saved.
5. Clear localStorage and confirm the app returns to the default light theme.
6. Confirm there are no console errors while using the app.

This assignment helped me understand how to create reusable logic using a custom React hook and how to sync React state with localStorage.

#
In this assignment, I created a custom React hook called useLocalStorage.

This hook saves and loads data from the browser's localStorage.

I used useState to store the theme value and useEffect to automatically save the theme whenever it changes.

Here is my app running. When I click the button, the theme changes from light mode to dark mode.

Now I will refresh the page. The theme stays the same because it was saved in localStorage.

This shows that my custom hook is reusable and works correctly.
