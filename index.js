import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

const API_URL = "https://movie-database-alternative.p.rapidapi.com/";
const config = {
    headers: {
        'X-RapidAPI-Key': 'bb1b0c3b45msh03d5eb1ed813550p1ce6ebjsn5f617364e1f6'
    }
};

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", { content: "Waiting for data..." });
});

app.post("/get-movie", async (req, res) => {
    const movieTitle = req.body.movieName;
    try {
        const response = await axios.get(API_URL + "?s=" + movieTitle + "&r=json", config);
        res.render("index.ejs", { Title: response.data.Search[0].Title,
            Poster: response.data.Search[0].Poster,
            Year: response.data.Search[0].Year,
            Type: response.data.Search[0].Type,
            imdbID: response.data.Search[0].imdbID
            });
            console.log(response.data.Search[0].Poster);
    } catch (error) {
        res.render("index.ejs", { content: JSON.stringify(error.response.data) });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
