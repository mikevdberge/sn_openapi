const { exec } = require('child_process');

const url = `report/report.html`
exec(`open -a "Google Chrome" ${url}`)