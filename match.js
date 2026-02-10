// const numbers=[45,55,23,98,19];
// // for(let i=0;i<numbers.length;i++){
// //     const number=numbers[i];
// //     console.log(number);
    
// // }

// for(const number of numbers){
//     console.log(number);
// }

const products=[
    {id:1,name:'xiami phone',price:19000},
    {id:2,name:'iphone',price:150000},
    {id:3,name:'nokia old phone',price:5000},
    {id:4,name:'walton tv',price:32000},
    {id:5,name:'samsung phone',price:160000},
    {id:6,name:'lenovo laptop',price:49000},
    {id:7,name:'hp laptop',price:32000},
    {id:8,name:'Phone one',price:800}
];

// for(const product of products){
//     console.log(product);
    
// }

function matchProducts(products,search){
  const matched=[];
  for(const product of products){
   if(product.name.toLowerCase().includes(search.toLowerCase())){
     matched.push(product);
   }
  }
  return matched;
}
//const result =matchProducts(products,'tv');
const result =matchProducts(products,'Phone');
console.log(result);
