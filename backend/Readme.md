---

## API 6: Search Actor by Name and List Films

**Endpoint:**
---
GET /actors/search-films?name=GUINESS

**Description:**
Returns all films for actors matching the given name (first or last).

**Test:**
curl "http://localhost:3000/actors/search-films?name=GUINESS"

---

## API 7: Update Film Description

**Endpoint:**
POST /films/:id/description

**Description:**
Update the description for a film in the film_text table.

**Test:**
curl -X POST -H "Content-Type: application/json" -d '{"description":"New description"}' http://localhost:3000/films/1/description

---

## API 8: Image Upload

**Endpoint:**
POST /upload/image

**Description:**
Upload an image and return its URL.

**Test:**
curl -F "image=@path/to/image.jpg" http://localhost:3000/upload/image

---

## API 9: Paginated Actors List

**Endpoint:**
GET /actors/paginated?page=1

**Description:**
Returns 10 actors at a time, with pagination info.

**Test:**
curl "http://localhost:3000/actors/paginated?page=1"

---

## API 10: Add Film to Actor

**Endpoint:**
POST /actors/:id/add-film

**Description:**
Add a film to an actor by actor ID.

**Test:**
curl -X POST -H "Content-Type: application/json" -d '{"film_id":1}' http://localhost:3000/actors/1/add-film

---

## API 11: Update Actor Details

**Endpoint:**
PUT /actors/:id

**Description:**
Update actor's first and last name.

**Test:**
curl -X PUT -H "Content-Type: application/json" -d '{"first_name":"NEW","last_name":"NAME"}' http://localhost:3000/actors/1

---

## API 12: Excel Upload/Merge

**Endpoint:**
POST /upload/excel

**Description:**
Upload Excel file, merge with actor table (insert/update).

**Test:**
curl -F "file=@path/to/file.xlsx" http://localhost:3000/upload/excel
---

## API 5: Get Paginated Grouped Films of Actors by First Name

**Problem Statement:**
Show the above grouped data 10 actors at a time. Keep 2 buttons Next and Previous. When user clicks next show the next 10 records, and when user clicks previous show the previous 10 records. Mind the boundary condition (pagination).

**Endpoint:**
GET /actors/films-grouped-by-firstname-paginated?first_name=PENELOPE&page=1

**Description:**
Returns all actors with the given first name, each with their list of films grouped under their name, paginated 10 actors at a time.

**How to test:**
- In your browser:
	http://localhost:3000/actors/films-grouped-by-firstname-paginated?first_name=PENELOPE&page=1
- Or with curl:
	curl "http://localhost:3000/actors/films-grouped-by-firstname-paginated?first_name=PENELOPE&page=1"

**Response:**
- JSON array of objects: { name: 'PENELOPE CRONYN', films: [ 'WONDERFUL DROP', ... ] }
- Pagination info: { page, hasNext, hasPrev }
---

## API 4: Get Films of All Actors with First Name in Grouped Format

**Problem Statement:**
Show all films of the actor with first name 'PENELOPE' in the following format:

Name: PENELOPE CRONYN
Title: WONDERFUL DROP
Title: VIRGINIAN PLUTO
...
Name: PENELOPE GUINESS
Title: ACADEMY DINOSAUR
...

**Endpoint:**
GET /actors/films-grouped-by-firstname?first_name=PENELOPE

**Description:**
Returns all actors with the given first name, each with their list of films grouped under their name.

**How to test:**
- In your browser:
	http://localhost:3000/actors/films-grouped-by-firstname?first_name=PENELOPE
- Or with curl:
	curl "http://localhost:3000/actors/films-grouped-by-firstname?first_name=PENELOPE"

**Response:**
- JSON array of objects: { name: 'PENELOPE CRONYN', films: [ 'WONDERFUL DROP', 'VIRGINIAN PLUTO', ... ] }

# Sakila Express Backend

## API 1: Get All Films of a Specific Actor

**Problem Statement:**
Show all films of the actor 'PENELOPE CRONYN' in a table.

**Endpoint:**
GET /actors/films?first_name=PENELOPE&last_name=CRONYN

**Description:**
Returns all films for the actor with the given first and last name.

**How to test:**
- In your browser:
	http://localhost:3000/actors/films?first_name=PENELOPE&last_name=CRONYN
- Or with curl:
	curl "http://localhost:3000/actors/films?first_name=PENELOPE&last_name=CRONYN"

**Response:**
- JSON array of films (film_id, title, release_year, rating)

---

## API 2: Get All Films of Actors by First Name

**Problem Statement:**
Show all films of the actor with first name 'PENELOPE' in a table.

**Endpoint:**
GET /actors/films-by-firstname?first_name=PENELOPE

**Description:**
Returns all films for all actors with the given first name.

**How to test:**
- In your browser:
	http://localhost:3000/actors/films-by-firstname?first_name=PENELOPE
- Or with curl:
	curl "http://localhost:3000/actors/films-by-firstname?first_name=PENELOPE"

**Response:**
- JSON array of films (first_name, last_name, film_id, title, release_year, rating)

---

## API 3: Get Paginated Films of Actors by First Name

**Problem Statement:**
Show the above data 10 rows at a time. Keep 2 buttons Next and Previous. When user clicks next show the next 10 records, and when user clicks previous show the previous 10 records. Mind the boundary condition.

**Endpoint:**
GET /actors/films-by-firstname-paginated?first_name=PENELOPE&page=1

**Description:**
Returns paginated films for all actors with the given first name. Use `page` query parameter (default 1). Each page contains 10 records.

**How to test:**
- In your browser:
	http://localhost:3000/actors/films-by-firstname-paginated?first_name=PENELOPE&page=1
- Or with curl:
	curl "http://localhost:3000/actors/films-by-firstname-paginated?first_name=PENELOPE&page=1"

**Response:**
- JSON array of films (first_name, last_name, film_id, title, release_year, rating)
- Pagination info: { page, hasNext, hasPrev }