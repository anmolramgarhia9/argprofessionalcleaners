# Google Sheets Integration Guide

This application supports two methods for automatically storing quote submissions in Google Sheets.

---

## Method A: Direct Google Sheets API (Recommended)

This method communicates directly from the Next.js server to Google Sheets using a Google Cloud Service Account.

### Step 1: Create a Google Sheet
1. Create a new Google Spreadsheet in your Google Drive.
2. Rename the tab from **"Sheet1"** to **"Leads"** (or configure `GOOGLE_SHEET_TAB` in your `.env.local` to match your tab name).
3. Copy the **Spreadsheet ID** from the URL:
   `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`

### Step 2: Create a Service Account
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project.
3. Enable the **Google Sheets API** under *APIs & Services* -> *Library*.
4. Go to *APIs & Services* -> *Credentials*.
5. Click **Create Credentials** -> **Service Account**.
6. Follow the prompts to create the account. Note the service account email (e.g. `your-service-account@project-id.iam.gserviceaccount.com`).
7. Once created, click on the service account, go to the **Keys** tab, click **Add Key** -> **Create New Key** -> Select **JSON**.
8. Save the downloaded JSON file securely.

### Step 3: Share the Spreadsheet
1. Open your Google Sheet.
2. Click **Share** in the top right corner.
3. Paste the **Service Account Email** and grant it **Editor** permissions.

### Step 4: Configure Environment Variables
Copy these values into your `.env.local` file:
```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project-id.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC7...\n-----END PRIVATE KEY-----\n"
GOOGLE_SPREADSHEET_ID=your_spreadsheet_id_from_url
GOOGLE_SHEET_TAB=Leads
```
*Note: Make sure to include the double quotes around the private key and replace newlines with `\n` if pasting as a single line.*

---

## Method B: Google Apps Script Webhook (Fallback)

If you prefer to write to Google Sheets without a Google Cloud Console account, you can use a Google Apps Script Web App.

### Step 1: Create a Google Sheet & Add Script
1. Create a Google Spreadsheet and open it.
2. Select **Extensions** -> **Apps Script**.
3. Replace the default code in `Code.gs` with the following:
```javascript
const SHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE';
const SHEET_TAB = 'Leads';
const SHARED_SECRET = 'YOUR_SECRET_PHRASE'; // e.g. a random password
const NOTIFY_EMAILS = 'argprofessionalcleaners@gmail.com';

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ok:false,error:'unauthorized'}))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_TAB)
      || SpreadsheetApp.openById(SHEET_ID).insertSheet(SHEET_TAB);
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp','Source','Name','Email','Phone','Service',
        'Bedrooms','Bathrooms','Suburb','Preferred Date','Notes','User Agent','IP']);
    }
    
    sheet.appendRow([
      body.ts || new Date().toISOString(),
      body.source || '',
      body.name || '', body.email || '', body.phone || '',
      body.service || '', body.bedrooms || '', body.bathrooms || '',
      body.suburb || '', body.date || '', body.notes || '',
      body.userAgent || '', body.ip || '',
    ]);

    // Send notification email to the team
    const subject = `New ${body.service || 'cleaning'} lead — ${body.name || 'unknown'}`;
    const html = `<h2>New cleaning lead</h2>
      <p><b>Name:</b> ${body.name}<br>
      <b>Phone:</b> <a href="tel:${body.phone}">${body.phone}</a><br>
      <b>Email:</b> <a href="mailto:${body.email}">${body.email}</a><br>
      <b>Service:</b> ${body.service}<br>
      <b>Bedrooms:</b> ${body.bedrooms} &nbsp; <b>Bathrooms:</b> ${body.bathrooms}<br>
      <b>Suburb:</b> ${body.suburb}<br>
      <b>Preferred date:</b> ${body.date}<br>
      <b>Source:</b> ${body.source}<br>
      <b>Notes:</b> ${body.notes || '—'}</p>
      <p style="color:#888">Submitted ${body.ts}</p>`;
    
    MailApp.sendEmail({ to: NOTIFY_EMAILS, subject, htmlBody: html });
    
    return ContentService.createTextOutput(JSON.stringify({ok:true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### Step 2: Deploy Web App
1. Click **Deploy** -> **New deployment**.
2. Select **Web app** as type.
3. Configure settings:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorise Google permission requests, and copy the resulting Web App URL.

### Step 3: Configure Environment Variables
Add these values to your `.env.local` file:
```env
LEAD_WEBHOOK_URL=https://script.google.com/macros/s/xxxx/exec
LEAD_WEBHOOK_SECRET=YOUR_SECRET_PHRASE
```

---

## Local Development Backup Fallback

If **neither** method is configured in `.env.local` (default behavior in local development), the server will safely append submissions to a file named `leads_backup.json` in the root of the project.
This guarantees you will never lose lead submissions during design iterations or testing.

---

## Direct Email SMTP Configuration (Optional)

When using **Method A (Direct Google Sheets API)** or **Method C (Local Backup Fallback)**, the Next.js server can dispatch a beautifully styled HTML notification email directly to **`argprofessionalcleaners@gmail.com`**. 

To enable this, add the following variables to your `.env.local` file:

```env
# ── Email SMTP Credentials ──────────────────────────────────────────
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=argprofessionalcleaners@gmail.com
# Use an App Password if using Gmail, not your main password:
SMTP_PASS=your_gmail_app_password
EMAIL_TO=argprofessionalcleaners@gmail.com
```

### Note on Gmail SMTP
If you are using a Gmail account (`argprofessionalcleaners@gmail.com`) to send the notifications, standard password logins will be blocked by Google's security settings. Instead:
1. Go to your **Google Account settings** (security section).
2. Enable **2-Step Verification**.
3. Go to **App Passwords** and generate a new app password for "Mail".
4. Copy the resulting 16-character code and paste it as the `SMTP_PASS` value in `.env.local`.

