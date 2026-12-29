/*
Test case -- Create booking
Request Type -- POST
Request Body -- Static data
*/
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com'

test("Create Booking with Static Data", async ({ request }) => {
    const requestPayload = {
        "firstname": "Neeha",
        "lastname": "Chowdary",
        "totalprice": 1100,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    }

    // send the post request
    const response = await request.post(`${BASE_URL}/booking`,{data:requestPayload});

    const responseBody = await response.json()

    // printing the response
    console.log(responseBody);

    // Validations
    // status code / status text
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

    // validating response body
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody).toHaveProperty('booking');
    expect(responseBody.bookingid).toEqual(expect.any(Number));
    expect(responseBody.booking.firstname).toEqual(expect.any(String));
    expect(responseBody.booking).toEqual(expect.any(Object));

    // validate booking fields
    const booking = await responseBody.booking;

    expect(booking).toMatchObject(requestPayload);
    expect(booking.bookingdates).toMatchObject(requestPayload.bookingdates);


    
})