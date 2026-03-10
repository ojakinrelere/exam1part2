let memes = []
let selectedBoxCount = "all"

function handleOnLoad() {
  document.getElementById('status').innerHTML = "Loading memes..."

  fetch("https://api.imgflip.com/get_memes")
    .then(response => response.json())
    .then(data => {
      memes = data.data.memes
      document.getElementById('status').innerHTML = "Memes loaded."
      createFilterMenu()
      createTable()
    })
    .catch(error => {
      document.getElementById('status').className = "alert alert-danger py-2"
      document.getElementById('status').innerHTML = "Failed to load memes. Open DevTools Console (F12) to see the error."
      console.log(error)
    })
}

function createFilterMenu() {
  let counts = []

  memes.forEach(meme => {
    if (counts.includes(meme.box_count) == false) {
      counts.push(meme.box_count)
    }
  })

  counts.sort((a, b) => a - b)

  let html = `
    <label class="form-label">Filter by number of boxes (bonus)</label>
    <select class="form-select w-auto mb-3" onchange="handleBoxCountChange(this.value)">
      <option value="all">All</option>
  `

  counts.forEach(count => {
    html += `<option value="${count}">${count}</option>`
  })

  html += `</select>`

  document.getElementById('favorite').innerHTML = html
}

function handleBoxCountChange(value) {
  selectedBoxCount = value
  createTable()
}

function createTable() {
  let html = `
    <table class="table table-dark">
      <tr>
        <th>Meme Name</th>
        <th>Image</th>
      </tr>
  `

  memes.forEach(meme => {
    if (selectedBoxCount != "all" && meme.box_count != Number(selectedBoxCount)) {
      return
    }

    html += `
      <tr>
        <td>${meme.name}</td>
        <td><img src="${meme.url}" style="height:120px"></td>
      </tr>
    `
  })

  html += `</table>`

  document.getElementById('app').innerHTML = html
}