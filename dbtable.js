const mysql=require('mysql');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123',
    database:'college2'
})
connection.connect(function(err){
    connection.query("create table faculty (Faculty varchar(25),Subject varchar(25),Experience varchar(25))",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });

});
connection.connect(function(err){
    connection.query("create table library (LID int,libraryName varchar(25))",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("create table marks (StudentName varchar(25),English int,science int)",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;