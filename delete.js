const mysql=require('mysql');
var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'info123',
    database:'college2'
})
connection.connect(function(err){
    connection.query("delete from faculty where Faculty='prof.pratik'",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("delete from marks where StudentName='shivani'",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
connection.connect(function(err){
    connection.query("delete from library where LID=415",function(err,result,fields){
        if(err) throw err;
        console.log(result);
    });
});
module.exports=connection;