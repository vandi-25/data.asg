function sumDistinct(set1,set2){
    let sum = 0;

    for (let i =0; i <set1.length; i++){
        if(!set2.includes(set1[i])) sum+= set1[i];
    }
    for(let i=0; i< set2.length;i++){
        if(!set1.includes(set2[i])) sum+= set2[i];
    }
    return sum;
}
let set1=[4,2,9,5,8,7];
let set2=[3,2,5,6,7,1];
console.log("sum of distinct elemts:" + sumDistinct(set1,set2));