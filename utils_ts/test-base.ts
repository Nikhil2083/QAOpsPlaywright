
import {test as baseTest} from "@playwright/test";
interface TestDataForOrder {
username: string;
password: string; 
productName:string;

}
export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
    
testDataForOrder : { 
    username :"nikhilguravnkil1@gmail.com",
    password : "Nikhil@123",
    productName :"ZARA COAT 3"
                  }

    }
)