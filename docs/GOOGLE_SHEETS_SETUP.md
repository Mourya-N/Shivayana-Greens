# Recording Orders in Google Sheets (Zero Backend Setup)

Because a static website has no backend server, all customer orders can be recorded automatically into a **shared Google Sheet** using a free **Google Apps Script Web App**:

## 1. Create the Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., `Shivayana Greens Wholesale Orders`).
2. Add the following header row in Row 1 (`A1:Q1`):
   `Order Ref | Timestamp | Full Name | Business Name | Business Type | Phone | Email | Required Products | Required Quantity | Cart Weight (g) | Subtotal (INR) | Discount (%) | Estimated Total (INR) | Complimentary Delivery | Delivery Frequency | Bespoke Cultivation | Additional Requirements`

## 2. Add the Apps Script
1. In the Google Sheet, click **Extensions → Apps Script**.
2. Paste this script and save:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.id || '',
    data.timestamp || new Date().toISOString(),
    data.fullName || '',
    data.businessName || '',
    data.businessType || '',
    "'" + (data.phone || ''),
    data.email || '',
    data.requiredProducts || '',
    data.requiredQuantity || '',
    data.totalGrams || 0,
    data.estimatedSubtotal || 0,
    (data.discountPercent || 0) / 100,
    data.estimatedTotal || 0,
    data.complimentaryDelivery ? 'Yes' : 'No',
    data.deliveryFrequency || '',
    data.interestedInBespoke ? 'Yes' : 'No',
    data.additionalRequirements || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Copy the generated Web App URL (`https://script.google.com/macros/s/.../exec`).

## 3. Connect to the Website
Create a `.env` file in the project root (or set the environment variable on Vercel/Netlify/Cloudflare):

```env
VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Rebuild (`npm run build`), and every submitted wholesale inquiry will automatically append a row to your Google Sheet.
