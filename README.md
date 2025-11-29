## cookies
## Project Description

This project demonstrates how to use **cookies** to store user preferences and device/browser information.  
The system notifies the user about cookies and allows them to **accept all, decline all, or customize** which cookies are stored.

## Demo

Here the live link: [Cookie sites](https://harpreetkaur2201.github.io/harpreet_kaur_API_assignment_2/)


## Features

- **Hero Section:** Full-page banner (100dvh) with welcome text.  
- **Two Dialog Boxes:**  
  1. **Consent Dialog:** Explains cookies, options to Accept All, Decline All, or open Settings.  
  2. **Settings Dialog:** Allows user to choose which cookies to store (all selected by default).  
- **Cookie Management Functions:**  
  - `setCookie()` → stores cookies with expiry  
  - `getCookie()` → retrieves cookie values  
  - `getBrowser()` → detects browser name  
  - `getOS()` → detects operating system  
  - `setDeviceCookies()` → stores browser, OS, and screen dimensions  
- **Automatic Behavior:**  
  - Checks if cookies are enabled  
  - Displays consent dialog only if no prior consent cookie exists  
  - Cookies last 15–20 seconds for testing purposes  
