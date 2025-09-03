const LessonLode = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      lessonShow(data.data);
    });

  const lessonShow = (lessonDatas) => {
    const lessonItem = document.getElementById("lesson-item");
    lessonItem.innerHTML = "";
    for (less of lessonDatas) {
      const lessdiv = document.createElement("div");
      lessdiv.innerHTML = `
      <button class=" btn btn-outline btn-primary">
                <i class="fa-solid fa-book-open"></i>Lesson - ${less.level_no}
              </button>
      
    
      
    

      `;
      lessonItem.appendChild(lessdiv);
    }
  };
};
LessonLode();
