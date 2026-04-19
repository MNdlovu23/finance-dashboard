const express = require("express")
const router = express.Router()
const supabase = require("../config/supabase")

//GET all transactions for a user
router.get("/", async (req, res, next) => {
    try{
        const {userId} = req.query 
        const {data, error} = await supabase
        .from("Transactions")
        .select("*")
        .eq("user_id", userId)
        .order("date", { ascending: false})
        if (error) throw error
        res.json(data)
    } catch (err) {
        next(err)
    }
})

//POST new transaction
router.post("/", async (req, res, next) => {
    try {
        const { userId, type, amount, category, description, date } = req.body
        if (!userId || !type || !amount || !category) {
            return res.status(400).json({error: "Missing require fields"})

        }
        const {data, error} = await supabase
        .from("Transactions")
        .insert([{
            user_id: userId,
            type,      //"income or expenses"
            amount: parseFloat(amount),
            category,
            description:description || "",
            date:date || new Date ().toISOString().split("T")[0]

        }])
        .select()
        if (error) throw error
        res.status(201).json(data[0])
    } catch (err) {
        next(err)
    }
    
    })

    //DELETE transaction
    router.delete("/:id" , async (req, res , next) => {
        try{
            const { error } = await supabase
            .from("Transactions")
            .delete()
            .eq("id", req.params.id)
            if (error) throw error
            res.json({success: true})
        } catch (err) {
            next(err)
        }
    })


module.exports = router