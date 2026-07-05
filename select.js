const mysql=require('mysql');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123',
    database:'college2'
})
connection.connect(function(err){
    connection.query("select *from faculty",function(err,result,fields){
        if (err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("select * from library",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("select * from library",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("select * from marks",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;