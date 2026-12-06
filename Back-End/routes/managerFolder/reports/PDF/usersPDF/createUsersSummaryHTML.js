//createUsersSummaryHTML.js
//responsible for creating the users report summary.
//displays the number of users by status and role.

//HTML template for the users summary
const usersSummaryHTML = `
    <section class="reportSummary">

      <h3 class="sectionTitle">USERS OVERVIEW</h3>

      <div class="summaryCards">

        <div class="summaryCard">
          <div class="summaryValue">{{totalUsers}}</div>
          <div class="summaryLabel">Total Users</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{activeUsers}}</div>
          <div class="summaryLabel">Active Users</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{inactiveUsers}}</div>
          <div class="summaryLabel">Inactive Users</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{clientsCount}}</div>
          <div class="summaryLabel">Clients</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{employeesCount}}</div>
          <div class="summaryLabel">Employees</div>
        </div>

        <div class="summaryCard">
          <div class="summaryValue">{{managersCount}}</div>
          <div class="summaryLabel">Managers</div>
        </div>

      </div>

      <div class="summaryDescription">
        Users registered within the selected date range,
        grouped by their current account status and role.
      </div>

    </section>

    <h3 class="sectionTitle">USERS DETAILS</h3>
  `;

//add the values to the HTML template
function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => values[key]);
}

//create the users report summary
function createUsersSummaryHTML(summary) {
  if (!summary) return "";

  return fillTemplate(usersSummaryHTML, summary);
}

module.exports = createUsersSummaryHTML;
