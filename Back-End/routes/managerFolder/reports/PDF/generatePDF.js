//generatePDF.js
//responsible for converting HTML to PDF using Puppeteer.
//returns the PDF as a Buffer.

const puppeteer = require("puppeteer");

//PDF footer template
const footerTemplate = `
  <div style="
    width: 100%;
    padding: 0 10mm;
    font-size: 9px;
    color: #997783;
    text-align: center;
  ">
    ELONA | Page
    <span class="pageNumber"></span>
    of
    <span class="totalPages"></span>
  </div>
`;

//PDF settings
const pdfSettings = {
  format: "A4",
  landscape: true,
  printBackground: true,
  displayHeaderFooter: true,

  headerTemplate: "<div></div>",
  footerTemplate,

  margin: {
    top: "15mm",
    bottom: "20mm",
    left: "10mm",
    right: "10mm",
  },
};

//prepare the page before creating the PDF
async function preparePage(browser, html) {
  const page = await browser.newPage();

  //setting the HTML content
  await page.setContent(html);

  //waiting for the fonts to be ready
  await page.evaluate(() => document.fonts.ready);

  return page;
}

//convert HTML to PDF
async function generatePDF(html) {
  const browser = await puppeteer.launch();

  try {
    const page = await preparePage(browser, html);

    //creating the PDF
    const pdf = await page.pdf(pdfSettings);

    return Buffer.from(pdf);
  } finally {
    //closing the browser
    await browser.close();
  }
}

module.exports = generatePDF;
