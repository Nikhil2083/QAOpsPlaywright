import { Expect, type Locator, type Page } from "@playwright/test";

let massage1 : string = "hello";
massage1 = "bye bye";
console.log(massage1);
let age1 : number = 30;
console.log(age1);
let isActive : boolean = false;

let numberArray : number[] = [1,2,3,4,5,6];

let data : any = "thius is my ts code";
data = 42;
console.log(data);

let user: {name:string,age:number,location:string} = {name:"nikhil",age:33,location:'pune'};
user.location = "mumbai";


class CartPage
{

    page : Page;
    cartProducts: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
    checkout: Locator;

constructor(page:any)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");

}
}