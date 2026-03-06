const express = require("express");

const app = express();
app.use(express.json());

let totalSeats = 100;
let lock = false;

// Book ticket
app.post("/api/book", (req, res) => {


if (lock) {
    return res.status(429).json({
        success: false,
        message: "Another booking in progress"
    });
}

lock = true;

setTimeout(() => {

    if (totalSeats <= 0) {
        lock = false;
        return res.json({
            success: false,
            message: "No seats available"
        });
    }

    totalSeats--;

    const bookingId = Date.now();

    lock = false;

    res.json({
        success: true,
        bookingId: bookingId,
        remaining: totalSeats
    });

}, 500);


});

// check seats
app.get("/api/seats", (req, res) => {
res.json({
remaining: totalSeats
});
});

app.listen(3000, () => {
console.log("Booking system running on port 3000");
});
