const mongoose=require('mongoose');
const ComplaintSchema=new mongoose.Schema({
 studentName:{type:String,required:true,trim:true,minlength:2},
 rollNumber:{type:String,required:true,trim:true},
 email:{type:String,required:true,trim:true,lowercase:true,match:/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/},
 category:{type:String,required:true,enum:['Classroom','Laboratory','Library','Washroom','Electricity','Internet','Other']},
 location:{type:String,required:true,trim:true},
 description:{type:String,required:true,trim:true,minlength:5},
 status:{type:String,enum:['Pending','In Progress','Resolved'],default:'Pending'}
},{timestamps:true});
module.exports=mongoose.model('Complaint',ComplaintSchema);