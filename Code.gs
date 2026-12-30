/**
 * WABulk AI — Google Sheets WhatsApp Bulk Sender (Google Apps Script)
 * Docs: https://github.com/wabulkai/wabulkai-google-sheets
 * Free 7-Day Trial: https://wabulkai.in/v2/register
 *
 * Sheet name: "WhatsApp_Sender"
 * Config cells:
 *   B2 = API Endpoint URL (https://wabulkai.in/api/messages/send-text)
 *   B3 = Your WABulk AI API Key (x-api-key)
 *   B4 = Session ID (optional)
 *   B5 = Min delay in seconds (recommended: 15)
 *   B6 = Max delay in seconds (recommended: 35)
 *
 * Contact rows (start at Row 9):
 *   Col A = Phone with country code (e.g. 919876543210)
 *   Col B = Name (replaces {{name}})
 *   Col C = Message text
 *   Col D = Status (auto-filled: Sent / Failed)
 *   Col E = Timestamp / Log
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('WABulk AI')
    .addItem('Send Pending Messages', 'sendWhatsAppMessages')
    .addItem('Setup Template Sheet', 'setupTemplateSheet')
    .addToUi();
}

function setupTemplateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('WhatsApp_Sender') || ss.insertSheet('WhatsApp_Sender');

  sheet.getRange('A1:B6').setValues([
    ['Setting', 'Value'],
    ['API Endpoint URL', 'https://wabulkai.in/api/messages/send-text'],
    ['API Key (x-api-key)', 'YOUR_API_KEY'],
    ['Session ID (optional)', ''],
    ['Min Delay (seconds)', 15],
    ['Max Delay (seconds)', 35],
  ]);
  sheet.getRange('A8:E8').setValues([['Phone', 'Name', 'Message', 'Status', 'Log']]);
  sheet.getRange('A9:E9').setValues([
    ['919876543210', 'Rahul', 'Hi {{name}}, this is a sample test message from WABulk AI!', 'Sample', 'Skipped automatically'],
  ]);
  sheet.autoResizeColumns(1, 5);
  SpreadsheetApp.getUi().alert('Template ready! Paste your API key in cell B3 and add contacts from Row 9.');
}

function sendWhatsAppMessages() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('WhatsApp_Sender');
  if (!sheet) {
    SpreadsheetApp.getUi().alert('Sheet "WhatsApp_Sender" not found. Run WABulk AI -> Setup Template Sheet first.');
    return;
  }

  var apiUrl = String(sheet.getRange('B2').getValue()).trim();
  var apiKey = String(sheet.getRange('B3').getValue()).trim();
  var sessionId = String(sheet.getRange('B4').getValue()).trim();
  var minDelay = Math.max(5, Number(sheet.getRange('B5').getValue()) || 15);
  var maxDelay = Math.max(minDelay, Number(sheet.getRange('B6').getValue()) || 35);

  if (!apiUrl || !apiKey || apiKey === 'YOUR_API_KEY') {
    SpreadsheetApp.getUi().alert('Please enter your real API URL (B2) and API Key (B3) from wabulkai.in.');
    return;
  }

  var lastRow = sheet.getLastRow();
  if (lastRow < 9) {
    SpreadsheetApp.getUi().alert('No contact rows found starting at Row 9.');
    return;
  }

  var sentCount = 0;
  var failCount = 0;

  for (var r = 9; r <= lastRow; r++) {
    var phone = String(sheet.getRange(r, 1).getValue()).trim();
    var name = String(sheet.getRange(r, 2).getValue()).trim();
    var text = String(sheet.getRange(r, 3).getValue());
    var status = String(sheet.getRange(r, 4).getValue()).trim().toLowerCase();

    if (!phone || !text || status === 'sent' || status.indexOf('sample') === 0) {
      continue;
    }

    if (name) {
      text = text.replace(/\{\{name\}\}/gi, name);
    }

    var payload = { to: phone, text: text };
    if (sessionId) {
      payload.sessionId = Number(sessionId) || sessionId;
    }

    try {
      var res = UrlFetchApp.fetch(apiUrl, {
        method: 'post',
        contentType: 'application/json',
        headers: { 'x-api-key': apiKey },
        payload: JSON.stringify(payload),
        muteHttpExceptions: true,
      });
      var code = res.getResponseCode();
      var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');

      if (code >= 200 && code < 300) {
        sheet.getRange(r, 4).setValue('Sent').setBackground('#d1fae5');
        sheet.getRange(r, 5).setValue(stamp + ' (OK)');
        sentCount++;
      } else {
        sheet.getRange(r, 4).setValue('Failed (' + code + ')').setBackground('#fee2e2');
        sheet.getRange(r, 5).setValue(res.getContentText().slice(0, 140));
        failCount++;
      }
    } catch (err) {
      sheet.getRange(r, 4).setValue('Failed').setBackground('#fee2e2');
      sheet.getRange(r, 5).setValue('Error: ' + err.message);
      failCount++;
    }

    SpreadsheetApp.flush();
    if (r < lastRow) {
      var waitSec = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
      Utilities.sleep(waitSec * 1000);
    }
  }

  SpreadsheetApp.getUi().alert('Done! Sent: ' + sentCount + ' | Failed: ' + failCount);
}
