
const assert=require('assert');const m=require('./index');let n=0;const t=(name,fn)=>{fn();n++;console.log('ok -',name);};
t('login',()=>assert.strictEqual(m.login('admin@demo.turf','demo1234').role,'Admin'));
t('login rejects wrong',()=>assert.throws(()=>m.login('admin@demo.turf','wrong')));
t('peak pricing',()=>assert.strictEqual(m.priceFor('T1','19:00').total,4500));
t('off-peak pricing',()=>assert.strictEqual(m.priceFor('T1','07:00').total,3500));
t('slot availability shows booked',()=>{const s=m.slotAvailability('T1','2027-01-03');assert.strictEqual(s.find(x=>x.time==='19:00').available,false);assert.strictEqual(s.find(x=>x.time==='18:00').available,true);});
t('double booking blocked',()=>assert.throws(()=>m.bookSlot({customer:'X',turfId:'T1',date:'2027-01-03',time:'19:00'})));
t('book new slot',()=>{const b=m.bookSlot({customer:'Ahmed',team:'Tigers',turfId:'T1',date:'2027-01-03',time:'18:00'});assert.strictEqual(b.advanceDue,2250);global._id=b.id;});
t('advance below minimum blocked',()=>assert.throws(()=>m.payAdvance(global._id,1000)));
t('pay advance',()=>assert.strictEqual(m.payAdvance(global._id,2250).status,'Advance Paid'));
t('confirm booking',()=>assert.strictEqual(m.confirmBooking(global._id).status,'Confirmed'));
t('confirmation message',()=>assert.ok(m.confirmationMessage(global._id).includes('Booking Confirmed')));
t('reminders',()=>assert.ok(m.reminders('2027-01-03').length>=2));
t('cancellation refund 6+ hours',()=>{const b=m.bookSlot({customer:'Sara',team:'Queens',turfId:'T2',date:'2027-01-05',time:'17:00'});m.payAdvance(b.id,1250);assert.strictEqual(m.cancelBooking(b.id,24).refund,1250);});
t('cancellation no refund late',()=>{const b=m.bookSlot({customer:'Omar',team:'Lions',turfId:'T2',date:'2027-01-05',time:'18:00'});m.payAdvance(b.id,1600);assert.strictEqual(m.cancelBooking(b.id,2).refund,0);});
t('dashboard',()=>assert.ok(m.dashboard().turfs===3&&m.dashboard().revenue>0));
console.log(`\n${n}/${n} tests pass`);
