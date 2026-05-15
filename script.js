function searchFlights(){

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    let msg = document.getElementById("msg");

    if(from === "" || to === "" || date === ""){

        msg.innerHTML = "Please fill all fields!";
        msg.style.color = "red";

        return;
    }

    localStorage.setItem("searchFrom", from);
    localStorage.setItem("searchTo", to);
    localStorage.setItem("searchDate", date);

    msg.innerHTML = "Searching flights...";
    msg.style.color = "lightgreen";

    setTimeout(() => {

        window.location.href = "flights.html";

    }, 1500);
}





function bookFlight(from, to, date, price){

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let booking = {
        from: from,
        to: to,
        date: date,
        price: price
    };

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    let msg = document.getElementById("msg");

    if(msg){

        msg.innerHTML = "Flight booked successfully!";
        msg.style.color = "green";
    }

    alert("Flight Booked Successfully ✈️");
}





function loadBookings(){

    let tableBody = document.getElementById("tableBody");

    if(!tableBody) return;

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    tableBody.innerHTML = "";

    bookings.forEach((booking, index) => {

        tableBody.innerHTML += `

        <tr>
            <td>${booking.from}</td>
            <td>${booking.to}</td>
            <td>${booking.date}</td>
            <td>$${booking.price}</td>

            <td>
                <button onclick="deleteBooking(${index})">
                    Delete
                </button>
            </td>
        </tr>

        `;
    });
}





function deleteBooking(index){

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.splice(index,1);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    loadBookings();
}





function clearBookings(){

    localStorage.removeItem("bookings");

    loadBookings();

    alert("All bookings deleted!");
}


loadBookings();