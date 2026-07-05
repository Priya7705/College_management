const mysql=require('mysql');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123',
    database:'college2'
})
connection.connect(function(err){
    connection.query("insert into faculty values('prof.samir','maths','2 year'),('prof.amir','science','4year'),('prof.arvind','maths','5 years'),('prof.pratik','science','6 years')",function(err,result,fields){
              if(err) throw err;
              console.log(result);
    });
});
connection.connect(function(err){
    connection.query("insert into library values('845','fifth library'),('415','sixth library')",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("insert into marks values('shivani',47,42),('amir',78,74),('arvind',84,47),('parth',48,56)",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;