// Пример для обработки переключателей
document.getElementById("airplane").addEventListener("change", (e) => {
    console.log("Авиарежим:", e.target.checked ? "Включен" : "Выключен");
});
