const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {

testDataForOrder : {
    username :"nikhilguravnkil1@gmail.com",
    password : "Nikhil@123",
    productName :"ZARA COAT 3"
                  }

    }
)