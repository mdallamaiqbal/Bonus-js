const numbers=[45,55,23,98,19];
// for(let i=0;i<numbers.length;i++){
//     const number=numbers[i];
//     console.log(number);
    
// }

for(const number of numbers){
    console.log(number);
}

const products=[
    {id:1,name:'ximi',price:19000},
    {id:2,name:'iphone',price:150000},
    {id:3,name:'nokia',price:29000},
    {id:4,name:'walton',price:32000},
    {id:5,name:'samsung',price:160000},
    {id:6,name:'lenovo',price:9000}
];

for(const product of products){
    console.log(product);
    
}