import express from 'express'
import cors from 'cors';
import { collectionName, connection } from './dbconfig.js';
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import verifyToken from "./middleware/verifyToken.js";
import bcrypt from "bcrypt";

const app = express();

app.use(cors());
app.use(express.json());
app.post("/signup", async (req, res) => {
    try {
        const userData = req.body;

        if (!userData.username || !userData.email || !userData.password) {
            return res.send({
                success: false,
                msg: "Please fill all fields"
            });
        }

        const db = await connection();
        const collection = db.collection("users");

        const existingUser = await collection.findOne({
            $or: [
                { username: userData.username },
                { email: userData.email }
            ]
        });

        if (existingUser) {
            return res.send({
                success: false,
                msg: "Username or Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        const result = await collection.insertOne({
            username: userData.username,
            email: userData.email,
            password: hashedPassword
        });

        if (!result.acknowledged) {
            return res.send({
                success: false,
                msg: "Signup failed"
            });
        }

        res.send({
            success: true,
            msg: "Signup successful"
        });

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            msg: "Internal Server Error"
        });
    }
});
app.post("/login", async (req, res) => {
    try {
        const userData = req.body;

        if (!userData.username || !userData.password) {
            return res.send({
                success: false,
                msg: "Please fill all fields"
            });
        }

        const db = await connection();
        const collection = db.collection("users");

        const result = await collection.findOne({
            username: userData.username
        });

        if (!result) {
            return res.send({
                success: false,
                msg: "Invalid Username"
            });
        }

        const match = await bcrypt.compare(
            userData.password,
            result.password
        );

        if (!match) {
            return res.send({
                success: false,
                msg: "Invalid Password"
            });
        }

        jwt.sign(
            {
                id: result._id,
                username: result.username,
                email: result.email
            },
            "Google",
            { expiresIn: "5d" },
            (err, token) => {
                if (err) {
                    return res.send({
                        success: false,
                        msg: "Token generation failed"
                    });
                }

                res.send({
                    success: true,
                    msg: "Login successful",
                    token
                });
            }
        );

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            msg: "Internal Server Error"
        });
    }
});

app.post("/add-task", verifyToken, async (req, res) => {
    const taskData = req.body;

    taskData.userId = req.user.id;
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.insertOne(taskData)
    if (result) {
        res.send({
            message: "new task added",
            success: true
        })
    } else {
        res.send({
            message: "adding failed",
            success: false
        })
    }

})
app.get("/tasks", verifyToken, async (req, res) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.find({
        userId: req.user.id
    }).toArray();
    if (result) {
        res.send({
            message: "task list",
            success: true,
            result
        })
    } else {
        res.send({
            message: "failed",
            success: false,

        })
    }

})
app.put("/update/:id", verifyToken, async (req, res) => {

    const id = req.params.id;

    const db = await connection();
    const collection = db.collection(collectionName);

    const result = await collection.updateOne(
        { _id: new ObjectId(id), userId: req.user.id },
        {
            $set: req.body
        }
    );

    res.send({
        success: true,
        message: "Task Updated",
        result
    });
});

app.get("/task/:id", async (req, res) => {

    const id = req.params.id;

    const db = await connection();
    const collection = db.collection(collectionName);

    const result = await collection.findOne({
        _id: new ObjectId(id),
        userId: req.user.id
    });

    if (result) {
        res.send({
            success: true,
            result
        });
    } else {
        res.send({
            success: false,
            message: "Task not found"
        });
    }
});

app.delete("/delete/:id", verifyToken, async (req, res) => {
    try {
        const id = req.params.id;

        const db = await connection();
        const collection = db.collection(collectionName);

        const result = await collection.deleteOne({
            _id: new ObjectId(id),
            userId: req.user.id
        });

        if (result.deletedCount === 1) {
            res.send({
                success: true,
                message: "Task deleted successfully"
            });
        } else {
            res.send({
                success: false,
                message: "Task not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Task deletion failed",
            error: error.message
        });
    }
});

app.delete("/delete-multiple", verifyToken, async (req, res) => {
    try {
        const { ids } = req.body;

        const db = await connection();
        const collection = db.collection(collectionName);

        // Convert string ids to ObjectId
        const objectIds = ids.map(id => new ObjectId(id));

        const result = await collection.deleteMany({
            _id: {
                $in: objectIds
            },
            userId: req.user.id
        });

        res.send({
            success: true,
            message: "Tasks deleted successfully",
            result
        });

    } catch (error) {
        res.send({
            success: false,
            message: "Failed to delete tasks",
            error: error.message
        });
    }
});

app.listen(3200)