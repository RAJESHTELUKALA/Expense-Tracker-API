const express=require("express");
const Expense=require("../models/expense");
const router=express.Router();

//Post
router.post("/",async(req,res)=>{
try{
const {title,amount,category}=req.body;

    if(!title||!amount||!category){
        return res.status(400).json({
          success:false,
          message:"Title,amount and category are required"
        });
    }

    const newExpense=await Expense.create({
        title,
        amount,
        category
    });

    res.status(201).json({
        success:true,
        message:"Expense added successfully",
        data:newExpense
    });

} catch(error){
    res.status(500).json({
        success:false,
        message:"failed to add expense",
        error:error.message
    });
}

});

//GET /api/expenses-View all expenses
router.get("/",async(req,res)=>{
try{
const expenses=await Expense.find().sort({created:-1});


    res.status(200).json({
        success:true,
        message:"Expenses fetches successfully",
        count:expenses.length,
        data:expenses
    });

} catch(error){
    res.status(500).json({
      success:false,
      message:"Failed to fetch expense",
      error:error.message
    });
}


});

//Get/api/expenses/summary/total-view expense summary
router.get("/summary/total",async(req,res)=>{
try{
const expenses=await Expense.find();

    const totalAmount=expenses.reduce((sum,expense)=>{
        return sum+expense.amount;
    },0);

    const categorySummary={};

    expenses.forEach((expense)=>{
        if(categorySummary[expense.category]){
            categorySummary[expense.category]+=expense.amount;
        }else{
            categorySummary[expense.category]=expense.amount;
        }
    });

    res.status(200).json({
        success:true,
        message:"Expense summary fetched successfully",
        totalTransactions:expenses.length,
        totalAmount,
        categorySummary
    });

} catch(error){
    res.status(500).json({
        success:false,
        message:"Failed to fetch summary",
        error:error.message
    });
}


});

//Get/api/expenses/:id-View a single expense
router.get("/:id",async(req,res)=>{
try{
const expense=await Expense.findById(req.params.id);

    if(!expense){
        return res.status(404).json({
            success:false,
            message:"Expense not found"
        });
    }

    res.status(200).json({
        success:true,
        message:"Expense fetched successfully",
        data:expense
    });

}catch(error){
    res.status(500).json({
        success:false,
        message:"Failed to fetch expense",
        error:error.message
    });
}
});
router.delete("/:id",async(req,res)=>{
    try{
        const deletedExpress=await Expense.findByIdAndDelete;
        if(!deletedExpense){
            return res.status(404).json({
                success: false,
                message:"Failed to delete expense",
                
            });
        }
        res.status(200).json({
            success:true,
            message:"Expense updated successfully",
            data:updatesExpense
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Failed to update expense",
            error:error.message
        });
    }
});
module.exports=router;