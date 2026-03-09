function createSampleSalesSpreadsheet() {
  var now = new Date();
  var timezone = Session.getScriptTimeZone();
  var timestamp = Utilities.formatDate(now, timezone, "yyyy-MM-dd HH:mm");
  var spreadsheet = SpreadsheetApp.create("GAS Sample Sales Dataset " + timestamp);
  var ordersSheet = spreadsheet.getActiveSheet().setName("Orders");
  var summarySheet = spreadsheet.insertSheet("Summary");

  var headers = [
    "Order ID",
    "Order Date",
    "Region",
    "Sales Rep",
    "Product",
    "Category",
    "Units",
    "Unit Price",
    "Revenue",
    "Status"
  ];

  var catalog = [
    { product: "Notebook Pro 13", category: "Hardware", price: 148000 },
    { product: "Notebook Air 11", category: "Hardware", price: 112000 },
    { product: "Workspace Seat", category: "Furniture", price: 38000 },
    { product: "Cloud Backup 1Y", category: "Subscription", price: 18000 },
    { product: "Support Plus", category: "Service", price: 24000 },
    { product: "Monitor 27\"", category: "Hardware", price: 46000 }
  ];
  var reps = ["Aiko", "Daichi", "Haru", "Mina", "Ren", "Sora"];
  var regions = ["East", "West", "North", "South", "Central"];
  var statuses = ["New", "Processing", "Completed", "On Hold"];

  var rows = [headers];
  for (var i = 1; i <= 60; i++) {
    var item = catalog[Math.floor(Math.random() * catalog.length)];
    var units = Math.floor(Math.random() * 8) + 1;
    var orderDate = new Date(now);
    orderDate.setDate(now.getDate() - Math.floor(Math.random() * 45));
    var revenue = units * item.price;

    rows.push([
      "ORD-" + Utilities.formatString("%04d", i),
      orderDate,
      regions[Math.floor(Math.random() * regions.length)],
      reps[Math.floor(Math.random() * reps.length)],
      item.product,
      item.category,
      units,
      item.price,
      revenue,
      statuses[Math.floor(Math.random() * statuses.length)]
    ]);
  }

  ordersSheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  ordersSheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#d9ead3");
  ordersSheet.getRange(2, 2, rows.length - 1, 1).setNumberFormat("yyyy-mm-dd");
  ordersSheet.getRange(2, 8, rows.length - 1, 2).setNumberFormat("#,##0");
  ordersSheet.getRange(1, 1, rows.length, headers.length).createFilter();
  ordersSheet.setFrozenRows(1);
  ordersSheet.autoResizeColumns(1, headers.length);

  var summaryValues = buildSummaryValues_(rows.slice(1));
  summarySheet.getRange(1, 1, summaryValues.length, summaryValues[0].length).setValues(summaryValues);
  summarySheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#cfe2f3");
  summarySheet.getRange(2, 2, summaryValues.length - 1, 1).setNumberFormat("#,##0");
  summarySheet.autoResizeColumns(1, 2);

  Logger.log("Spreadsheet URL: %s", spreadsheet.getUrl());
  return spreadsheet.getUrl();
}

function buildSummaryValues_(orderRows) {
  var totals = {};
  var totalRevenue = 0;

  orderRows.forEach(function(row) {
    var region = row[2];
    var revenue = row[8];
    totals[region] = (totals[region] || 0) + revenue;
    totalRevenue += revenue;
  });

  var values = [["Metric", "Value"]];
  values.push(["Total Orders", orderRows.length]);
  values.push(["Total Revenue", totalRevenue]);
  values.push(["Average Order Value", Math.round(totalRevenue / orderRows.length)]);

  Object.keys(totals).sort().forEach(function(region) {
    values.push(["Revenue - " + region, totals[region]]);
  });

  return values;
}
