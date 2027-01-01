// Ecommerce Automation App — working logic with dummy data (demo examples only).
const products=[
 {id:'P1',name:'Premium Cotton Kurta',category:'Fashion',price:3499,compareAt:4999,sizes:{S:12,M:20,L:8,XL:0},rating:4.8},
 {id:'P2',name:'Running Shoes AirFlex',category:'Footwear',price:7999,compareAt:10999,sizes:{40:6,41:9,42:14,43:3,44:0},rating:4.7},
 {id:'P3',name:'Wireless Earbuds Pro',category:'Electronics',price:5499,compareAt:7499,sizes:{Standard:45},rating:4.6},
 {id:'P4',name:'Luxury Handbag Milano',category:'Fashion',price:12499,compareAt:16999,sizes:{Standard:7},rating:4.9},
 {id:'P5',name:'Smart Watch Series 9',category:'Electronics',price:18999,compareAt:24999,sizes:{'41mm':10,'45mm':5},rating:4.8},
 {id:'P6',name:'Organic Skincare Set',category:'Beauty',price:4299,compareAt:5999,sizes:{Standard:32},rating:4.7},
];
const users=[
 {email:'admin@demo.store',password:'demo1234',role:'Admin',name:'Store Admin'},
 {email:'support@demo.store',password:'demo1234',role:'Support',name:'Support Agent'},
 {email:'customer@demo.store',password:'demo1234',role:'Customer',name:'Demo Customer'},
];
let orders=[
 {id:'ORD-1001',customer:'Ayesha Khan',items:2,total:8998,status:'Shipped',city:'Lahore',eta:'Tomorrow'},
 {id:'ORD-1002',customer:'Bilal Ahmed',items:1,total:7999,status:'Packed',city:'Karachi',eta:'2 days'},
 {id:'ORD-1003',customer:'Fatima Noor',items:3,total:15497,status:'Delivered',city:'Islamabad',eta:'Delivered'},
 {id:'ORD-1004',customer:'Usman Tariq',items:1,total:5499,status:'Processing',city:'Faisalabad',eta:'3 days'},
];
let carts=[
 {id:'CART-21',customer:'Hira Shah',phone:'+92 300 1111111',items:2,value:12498,hoursAgo:5,recovered:false},
 {id:'CART-22',customer:'Ali Raza',phone:'+92 300 2222222',items:1,value:7999,hoursAgo:26,recovered:false},
 {id:'CART-23',customer:'Mahnoor Aslam',phone:'+92 300 3333333',items:4,value:21496,hoursAgo:2,recovered:false},
];
let inbox=[
 {id:'MSG-1',channel:'WhatsApp',customer:'Ayesha Khan',text:'Mera order kab deliver hoga?',assignee:null,status:'Open'},
 {id:'MSG-2',channel:'Instagram',customer:'Bilal Ahmed',text:'Size 42 available hai?',assignee:'Support Agent',status:'Open'},
 {id:'MSG-3',channel:'Facebook',customer:'Fatima Noor',text:'Exchange policy kya hai?',assignee:null,status:'Open'},
];
const stages=['Processing','Packed','Shipped','Out for Delivery','Delivered'];
function login(email,password){const u=users.find(x=>x.email===email&&x.password===password);if(!u)throw new Error('Invalid credentials');return{role:u.role,name:u.name};}
function searchProducts(q='',category='All'){return products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(q.toLowerCase()));}
function checkAvailability(id,size){const p=products.find(x=>x.id===id);if(!p)return{available:false,stock:0};const stock=p.sizes[size]??0;return{available:stock>0,stock,low:stock>0&&stock<=5};}
function discountPercent(p){return Math.round((1-p.price/p.compareAt)*100);}
function addToCart(cart,id,size,qty=1){const a=checkAvailability(id,size);if(!a.available)throw new Error('Out of stock for selected size');const p=products.find(x=>x.id===id);cart.push({id,size,qty,price:p.price});return cart;}
function cartTotal(cart){return cart.reduce((s,i)=>s+i.price*i.qty,0);}
function abandonedFollowUps(minHours=1){return carts.filter(c=>!c.recovered&&c.hoursAgo>=minHours).map(c=>({...c,message:`Hi ${c.customer}, your cart worth Rs ${c.value.toLocaleString()} is waiting. Complete your order today and get free delivery!`}));}
function recoverCart(id){const c=carts.find(x=>x.id===id);if(!c)throw new Error('Cart not found');c.recovered=true;return c;}
function placeOrder(customer,cart,city){if(!cart.length)throw new Error('Cart is empty');const o={id:'ORD-'+(1005+orders.length-4),customer,items:cart.reduce((s,i)=>s+i.qty,0),total:cartTotal(cart),status:'Processing',city,eta:'3 days'};orders.push(o);return o;}
function trackOrder(id){const o=orders.find(x=>x.id===id);if(!o)return null;return{...o,stageIndex:stages.indexOf(o.status),timeline:stages.map((s,i)=>({stage:s,done:i<=stages.indexOf(o.status)}))};}
function advanceOrder(id){const o=orders.find(x=>x.id===id);if(!o)throw new Error('Order not found');const i=stages.indexOf(o.status);if(i<stages.length-1)o.status=stages[i+1];return o;}
function deliveryUpdate(o){return `Hi ${o.customer}, your order ${o.id} is now ${o.status}. Expected delivery: ${o.eta} (${o.city}). Track anytime in the app.`;}
function assignConversation(id,agent){const m=inbox.find(x=>x.id===id);if(!m)throw new Error('Conversation not found');m.assignee=agent;return m;}
function replyConversation(id,text){const m=inbox.find(x=>x.id===id);if(!m)throw new Error('Conversation not found');m.status='Replied';m.reply=text;return m;}
function dashboard(){return{products:products.length,orders:orders.length,revenue:orders.reduce((s,o)=>s+o.total,0),pendingCarts:carts.filter(c=>!c.recovered).length,recoverableValue:carts.filter(c=>!c.recovered).reduce((s,c)=>s+c.value,0),openChats:inbox.filter(m=>m.status==='Open').length,delivered:orders.filter(o=>o.status==='Delivered').length};}
module.exports={products,users,orders,carts,inbox,stages,login,searchProducts,checkAvailability,discountPercent,addToCart,cartTotal,abandonedFollowUps,recoverCart,placeOrder,trackOrder,advanceOrder,deliveryUpdate,assignConversation,replyConversation,dashboard};
