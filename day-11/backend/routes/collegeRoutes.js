import express from "express";

const router = express.Router();

const colleges = [];

router.get("/", (req, res) => {
    res.status(200).json(colleges);
});

router.post("/", (req, res) => {
    const { name, email } = req.body;

    const college = {
        id: colleges.length + 1,
        name,
        email
    };

    colleges.push(college);

    res.status(201).json({
        message: "College added",
        college
    });
});

router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const college = colleges.find(c => c.id === id);

    if (!college) {
        return res.status(404).json({
            message: "College not found"
        });
    }

    college.name = req.body.name;
    college.email = req.body.email;

    res.status(200).json({
        message: "College updated",
        college
    });
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = colleges.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "College not found"
        });
    }

    colleges.splice(index, 1);

    res.status(200).json({
        message: "College deleted"
    });
});

export default router; 

