const flights = [

{ id: 1, flightNo: "AI101", airline: "Air India", from: "Chennai", to: "Delhi", time: "06:00 AM", duration: "2h 40m", price: 5200, rating: 4.5 },
{ id: 2, flightNo: "6E201", airline: "IndiGo", from: "Chennai", to: "Mumbai", time: "08:30 AM", duration: "2h 10m", price: 4800, rating: 4.2 },
{ id: 3, flightNo: "SG301", airline: "SpiceJet", from: "Chennai", to: "Bangalore", time: "10:00 AM", duration: "1h 05m", price: 3200, rating: 4.6 },
{ id: 4, flightNo: "AI104", airline: "Air India", from: "Chennai", to: "Hyderabad", time: "12:00 PM", duration: "1h 20m", price: 3500, rating: 4.1 },
{ id: 5, flightNo: "6E202", airline: "IndiGo", from: "Chennai", to: "Kolkata", time: "02:00 PM", duration: "2h 30m", price: 5600, rating: 4.3 },

{ id: 6, flightNo: "AI201", airline: "Air India", from: "Delhi", to: "Mumbai", time: "07:00 AM", duration: "2h 00m", price: 5000, rating: 4.7 },
{ id: 7, flightNo: "SG401", airline: "SpiceJet", from: "Delhi", to: "Kolkata", time: "09:30 AM", duration: "2h 10m", price: 5400, rating: 4.4 },
{ id: 8, flightNo: "6E305", airline: "IndiGo", from: "Delhi", to: "Bangalore", time: "11:00 AM", duration: "2h 50m", price: 6000, rating: 4.5 },
{ id: 9, flightNo: "AI207", airline: "Air India", from: "Delhi", to: "Hyderabad", time: "01:00 PM", duration: "2h 15m", price: 5700, rating: 4.2 },
{ id: 10, flightNo: "SG405", airline: "SpiceJet", from: "Delhi", to: "Chennai", time: "03:00 PM", duration: "2h 40m", price: 5200, rating: 4.6 },

{ id: 11, flightNo: "6E401", airline: "IndiGo", from: "Mumbai", to: "Chennai", time: "06:45 AM", duration: "2h 05m", price: 4900, rating: 4.3 },
{ id: 12, flightNo: "AI302", airline: "Air India", from: "Mumbai", to: "Delhi", time: "08:15 AM", duration: "2h 00m", price: 5100, rating: 4.5 },
{ id: 13, flightNo: "SG502", airline: "SpiceJet", from: "Mumbai", to: "Kolkata", time: "10:45 AM", duration: "2h 20m", price: 5300, rating: 4.4 },
{ id: 14, flightNo: "6E402", airline: "IndiGo", from: "Mumbai", to: "Hyderabad", time: "12:15 PM", duration: "1h 30m", price: 4100, rating: 4.2 },
{ id: 15, flightNo: "AI303", airline: "Air India", from: "Mumbai", to: "Bangalore", time: "02:45 PM", duration: "1h 40m", price: 3900, rating: 4.7 },

{ id: 16, flightNo: "SG601", airline: "SpiceJet", from: "Bangalore", to: "Delhi", time: "07:15 AM", duration: "2h 50m", price: 6100, rating: 4.6 },
{ id: 17, flightNo: "6E501", airline: "IndiGo", from: "Bangalore", to: "Mumbai", time: "09:45 AM", duration: "1h 40m", price: 3700, rating: 4.3 },
{ id: 18, flightNo: "AI401", airline: "Air India", from: "Bangalore", to: "Chennai", time: "11:30 AM", duration: "1h 00m", price: 3200, rating: 4.5 },
{ id: 19, flightNo: "SG602", airline: "SpiceJet", from: "Bangalore", to: "Hyderabad", time: "01:45 PM", duration: "1h 10m", price: 3400, rating: 4.4 },
{ id: 20, flightNo: "6E502", airline: "IndiGo", from: "Bangalore", to: "Kolkata", time: "04:00 PM", duration: "2h 35m", price: 5800, rating: 4.2 },

{ id: 21, flightNo: "AI501", airline: "Air India", from: "Hyderabad", to: "Delhi", time: "06:30 AM", duration: "2h 15m", price: 5600, rating: 4.3 },
{ id: 22, flightNo: "SG701", airline: "SpiceJet", from: "Hyderabad", to: "Mumbai", time: "08:00 AM", duration: "1h 30m", price: 4200, rating: 4.5 },
{ id: 23, flightNo: "6E601", airline: "IndiGo", from: "Hyderabad", to: "Chennai", time: "10:00 AM", duration: "1h 20m", price: 3500, rating: 4.6 },
{ id: 24, flightNo: "AI502", airline: "Air India", from: "Hyderabad", to: "Bangalore", time: "12:30 PM", duration: "1h 05m", price: 3400, rating: 4.2 },
{ id: 25, flightNo: "SG702", airline: "SpiceJet", from: "Hyderabad", to: "Kolkata", time: "03:00 PM", duration: "2h 25m", price: 5500, rating: 4.3 },

{ id: 26, flightNo: "6E701", airline: "IndiGo", from: "Kolkata", to: "Delhi", time: "07:00 AM", duration: "2h 10m", price: 5300, rating: 4.4 },
{ id: 27, flightNo: "AI601", airline: "Air India", from: "Kolkata", to: "Mumbai", time: "09:30 AM", duration: "2h 25m", price: 5400, rating: 4.5 },
{ id: 28, flightNo: "SG801", airline: "SpiceJet", from: "Kolkata", to: "Chennai", time: "11:45 AM", duration: "2h 30m", price: 5600, rating: 4.3 },
{ id: 29, flightNo: "6E702", airline: "IndiGo", from: "Kolkata", to: "Hyderabad", time: "01:45 PM", duration: "2h 15m", price: 5200, rating: 4.2 },
{ id: 30, flightNo: "AI602", airline: "Air India", from: "Kolkata", to: "Bangalore", time: "04:30 PM", duration: "2h 40m", price: 5800, rating: 4.6 },

{ id: 31, flightNo: "SG901", airline: "SpiceJet", from: "Pune", to: "Delhi", time: "06:30 AM", duration: "2h 10m", price: 4900, rating: 4.1 },
{ id: 32, flightNo: "6E801", airline: "IndiGo", from: "Pune", to: "Mumbai", time: "08:00 AM", duration: "1h 00m", price: 3000, rating: 4.4 },
{ id: 33, flightNo: "AI701", airline: "Air India", from: "Pune", to: "Bangalore", time: "10:30 AM", duration: "1h 45m", price: 4200, rating: 4.2 },
{ id: 34, flightNo: "SG902", airline: "SpiceJet", from: "Pune", to: "Hyderabad", time: "01:00 PM", duration: "1h 30m", price: 3800, rating: 4.3 },
{ id: 35, flightNo: "6E802", airline: "IndiGo", from: "Pune", to: "Chennai", time: "03:30 PM", duration: "1h 50m", price: 4100, rating: 4.5 },

{ id: 36, flightNo: "AI801", airline: "Air India", from: "Ahmedabad", to: "Delhi", time: "06:45 AM", duration: "1h 45m", price: 4600, rating: 4.2 },
{ id: 37, flightNo: "SG1001", airline: "SpiceJet", from: "Ahmedabad", to: "Mumbai", time: "09:00 AM", duration: "1h 10m", price: 3200, rating: 4.4 },
{ id: 38, flightNo: "6E901", airline: "IndiGo", from: "Ahmedabad", to: "Bangalore", time: "11:30 AM", duration: "2h 10m", price: 4800, rating: 4.5 },
{ id: 39, flightNo: "AI802", airline: "Air India", from: "Ahmedabad", to: "Hyderabad", time: "02:00 PM", duration: "1h 50m", price: 4400, rating: 4.3 },
{ id: 40, flightNo: "SG1002", airline: "SpiceJet", from: "Ahmedabad", to: "Chennai", time: "04:30 PM", duration: "2h 20m", price: 5100, rating: 4.1 },

{ id: 41, flightNo: "6E1001", airline: "IndiGo", from: "Jaipur", to: "Delhi", time: "07:15 AM", duration: "1h 00m", price: 2500, rating: 4.6 },
{ id: 42, flightNo: "AI901", airline: "Air India", from: "Jaipur", to: "Mumbai", time: "09:45 AM", duration: "1h 50m", price: 4200, rating: 4.3 },
{ id: 43, flightNo: "SG1101", airline: "SpiceJet", from: "Jaipur", to: "Bangalore", time: "12:15 PM", duration: "2h 30m", price: 5300, rating: 4.2 },
{ id: 44, flightNo: "6E1002", airline: "IndiGo", from: "Jaipur", to: "Hyderabad", time: "02:45 PM", duration: "2h 05m", price: 5000, rating: 4.4 },
{ id: 45, flightNo: "AI902", airline: "Air India", from: "Jaipur", to: "Chennai", time: "05:15 PM", duration: "2h 40m", price: 5600, rating: 4.5 },

{ id: 46, flightNo: "SG1201", airline: "SpiceJet", from: "Goa", to: "Mumbai", time: "06:00 AM", duration: "1h 05m", price: 3000, rating: 4.6 },
{ id: 47, flightNo: "6E1101", airline: "IndiGo", from: "Goa", to: "Delhi", time: "08:30 AM", duration: "2h 30m", price: 5200, rating: 4.3 },
{ id: 48, flightNo: "AI1001", airline: "Air India", from: "Goa", to: "Bangalore", time: "11:00 AM", duration: "1h 15m", price: 3500, rating: 4.4 },
{ id: 49, flightNo: "SG1202", airline: "SpiceJet", from: "Goa", to: "Hyderabad", time: "01:30 PM", duration: "1h 30m", price: 3700, rating: 4.2 },
{ id: 50, flightNo: "6E1102", airline: "IndiGo", from: "Goa", to: "Chennai", time: "04:00 PM", duration: "1h 45m", price: 3900, rating: 4.5 }

];

export default flights;