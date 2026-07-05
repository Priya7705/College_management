const mysql=require('mysql');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123'
})
connection.connect(function(err){
    connection.query("create database college2",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;