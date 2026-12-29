import {test, expect} from '@playwright/test';
import fs from 'fs';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('Create Booking using JSON Data', async ({request}) => {

    // Read the request payload from JSON file
    const jsonFile = './testData/requestPayload.json';
    const requestPayload = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));
    
    // send the Post Request
    const response = await request.post(`${BASE_URL}/booking`, {data: requestPayload});
    const responseBody = await response.json();
    
    // Printing json()
    console.log(responseBody);

    // assertions
    // resonse code / status text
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
    expect(booking).toMatchObject({
        firstname: requestPayload.firstname,
        lastname: requestPayload.lastname,
        totalprice: requestPayload.totalprice,  
    })
    
    expect(booking.bookingdates).toMatchObject(requestPayload.bookingdates);
})
