const fetch = require('node-fetch');



function callApi(text) {
    const encodedParams = new URLSearchParams();
    encodedParams.append("q", text);
    encodedParams.append("target", "fr");
    encodedParams.append("source", "en");

    const url = 'https://google-translate1.p.rapidapi.com/language/translate/v2/';
    console.log("url: " + url);

    console.log("text: " + text);

    const options = {
        method: 'POST',
        headers: {
            'content-type': 'application/x-www-form-urlencoded',
            'Accept-Encoding': 'application/gzip',
            'X-RapidAPI-Key': 'f5917537acmsh84c83fce8ce3e3ep139698jsn15947cb9817c',
            'X-RapidAPI-Host': 'google-translate1.p.rapidapi.com'
        },
        body: encodedParams
    };

    return fetch(url, options)
        .then(res => res.json())
        .then(json => {
            console.log("json: " + json);
            return json;
        })
        .catch(err => {
            console.log("err: " + err);
            return err;
        });
}

//send the text to the api and get the translation
async function translateLangauge(req, res) {
    try {
        const text = req.params.text;
        console.log("text: " + text);
        const translation = await callApi(text);
        console.log("translation: " + translation);
        res.status(200).json(translation);
    } catch (err) {
        console.error(err);
        res.sendStatus(500);
    }
}



module.exports = {
    translateLangauge
}