import test from 'node:test'
import assert from 'node:assert/strict'
import { deadlines } from './index.mjs'
const lease = {id:'A', expires:'2028-03-01',noticeDays:1}
const run = (date,rows=[lease]) => deadlines(rows,date)
test('leap day',()=>assert.equal(run('2028-02-29')[0].status,'due today'))
test('expired takes precedence',()=>assert.equal(run('2028-03-02')[0].status,'expired'))
test('reject calendar rollover',()=>assert.throws(()=>run('2027-02-29'),/valid/))
test('unique identifiers',()=>assert.throws(()=>run('2027-01-01',[lease,lease]),/duplicate/))
test('earliest deadline first',()=>assert.equal(run('2028-02-28',[lease,{...lease,id:'B',noticeDays:3}])[0].status,'overdue'))
