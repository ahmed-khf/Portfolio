const result = require('../reports/mobile.json')
const errors = require('../reports/checks.json')
const summary = Object.fromEntries(Object.entries(result.categories).map(([name,item]) => [name,Math.round(item.score*100)]))
console.log('Mobile Lighthouse',result.lighthouseVersion,JSON.stringify(summary))
for (const [name,audit] of Object.entries(result.audits)) {
  if (audit.score !== null && audit.score < 0.9) console.log('Below target',name,audit.displayValue||'',JSON.stringify(audit.details?.items?.[0]||'').slice(0,350))
}
if (errors.length || Object.values(summary).some(score=>score<90)) process.exitCode=1
