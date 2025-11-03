
// 1.
// let bookPrice = 750;
// let bookAmount = 14;
// console.log(bookPrice+bookAmount);


// 2.
// let kmhSpeed = 75;
// let msSpeed= 75 / 3.6
// console.log(msSpeed);


// 3.
// let birthDate = new Date('1989-05-20');
// let today = new Date();
// let differenceDay = today-birthDate;
// let differenceDays = Math.floor(differenceDay / (1000*3600*24));
// console.log(differenceDays);

// 4.
// let num = 10;
// let result = num ** 5;
// let rem = num % 3;
// console.log( result);  
// console.log( rem);  


// 5.
// let firstName = 'Chinara';
// let lastName = 'Isbatova';
// let next = 'Tanışlığımıza çox şadam!'
// console.log("Sizin adınız " + firstName + " " + lastName + ". Tanışlığımıza çox şadam!");


// 6.
// let firstName = 'Chinara'
// let lastName = 'İsbatova'
// console.log("Sizi bir daha görməyimizə şadıq, " + firstName + " " + lastName);


// 7.
// let fullName = "Murad Orucov";
// let say = fullName.replaceAll(" ",""). length;
// console.log(say);

// 8.
// let fullName = "Chinara Isbatova";
// let space = fullName.indexOf(" ");
// let firstName = fullName[0];
// let lastName = fullName[space + 1];
// console.log(firstName + lastName);  

// 9. 
// let fullName = prompt("Ad və soyadınızı daxil edin");

// let spaceIndex = fullName.indexOf(" "); 

// let firstName = fullName.slice(0, spaceIndex); 
// let lastName = fullName.slice(spaceIndex + 1); 

// console.log(lastName + " " + firstName); 

// 10. 
// let name = prompt("Adınızı daxil edin:");

// console.log(`Salam, ${name}!`);

// 11.
// let a = +prompt("Birinci ədədi daxil et:");
// let b = +prompt("İkinci ədədi daxil et:");
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);

// 12.
// let result = 12345 * 98765; 
// let str = String(result);
// console.log(str[5]); 

// 13.
// console.log("" + 1 + 0);      // "10"
// console.log("" - 1 + 0);      // -1
// console.log("true" - false);  // NaN
// console.log(6 / "3");         // 2
// console.log(4 + 5 + "px");    // "9px"
// console.log("$" + 4 + 5);     // "$45"
// console.log("4" - 2);         // 2
// console.log("4px" - 2 + "px");// "NaNpx"
// console.log(7 / 0);           // Infinity
// console.log("-9" + 5);        // "-95"
// console.log("-9" - 5);        // -14
// console.log(null + 1);        // 1
// console.log(undefined + 1);   // NaN

// 14.
// let number = prompt("Dörd rəqəmli ədəd daxil edin:");
// let sum = Number(number[0]) + Number(number[1]) + Number(number[2]) + Number(number[3]);
// console.log(sum);

// 15.
// let fullName = prompt("Soyad və adınızı daxil edin:");
// let space = fullName.indexOf(" ");
// let name = fullName.slice(space + 1);
// console.log(`Salam, ${name}!`);

// 16.
// let price = prompt("Qiyməti 530.90 formatında daxil edin:");
// let manat = price.split(".")[0];
// let qepik = price.split(".")[1];
// console.log(`${manat} manat ${qepik} qəpik`);

// 17.
// let salary = +prompt("Əmək haqqınızı daxil edin:");
// let net = salary * 0.87;
// console.log(`Vergisiz məbləğ: ${net.toFixed(2)}`);


// 18.
// let fullName = prompt("Soyad Ad Ata adı daxil edin:");
// let space1 = fullName.indexOf(" ");
// let space2 = fullName.lastIndexOf(" ");
// let surname = fullName.slice(0, space1);
// let name = fullName[space1 + 1];
// let father = fullName[space2 + 1];
// console.log(`${surname} ${name}.${father}.`);


// 19.
// let value = 10;
// console.log(value < 15);  
// console.log(value <= 10); 
// console.log(value != 20);  
// console.log(value + 5 < 20);
// console.log(value * 2 < 25);