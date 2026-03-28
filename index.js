// /* Отрефактори компонент React.
// Используется связка React + Redux
// Типизации нет, и будем считать что не нужна.
// */

// export const Game = ({ gameId }) => {
//   const siteVersion = useSelector(selectSiteVersion); // 'mobile' | 'desktop'

//   const [isLoading, setIsLoading] = useState(false);
//   const [isFullScreen, setIsFullScreen] = useState(false);
//   const [game, setGame] = useState({ title: "", description: "" });

//   if (!gameId) {
//     return <div>Empty</div>;
//   }

//   const api_params = useCallback(() => {
//     return {
//       id: gameId,
//       mode: "real",
//       platform: siteVersion,
//     };
//   });

//   const loadGame = async () => {
//     setIsLoading(true);
//     const game = await requestGame(api_params); // { title: 'какой то титл', description: 'какое то описание' }

//     setIsLoading(false);
//     setGame(game);
//   };

//   if (siteVersion === "mobile") {
//     useEffect(async () => {
//       await loadGame();
//     });
//   }

//   useEffect(() => {
//     document.addEventListener("fullscreenchange", () =>
//       setIsFullScreen(!isFullScreen),
//     );
//   });

//   return (
//     <div className={isFullScreen ? "fullscreen" : ""}>
//       <div>{game.title}</div>
//       <div>{game.description}</div>
//       {isLoading && <div>Loading...</div>}
//     </div>
//   );
// };

// export default Game;

// // 1 Напистаь функцию sleep
// const sleep_test = async () => {
//   console.log("1");
//   function sleep(ms) {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         resolve();
//       }, ms);
//     });
//   }

//   await sleep(3000);
//   console.log("2");
// };

// sleep_test();

// // 3 код выводит 1. почему? мы удаляем же сразу?
// const test = () => {
//   document.addEventListener("click", () => {
//     console.log("l");
//   });

//   document.removeEventListener("click", () => {
//     console.log("l");
//   });
// };

// test();

//cbacbebabacd

// function seachallAnagramsInSrting(str, substr){
//   const res = []

//   for(let i = 0; i < str.)
// }
// должна вернуть сумму всех чисел массива

// function flatten(arr) {
//   let res = [];

//   function inner(a) {
//     for (let el of a) {
//       if (Array.isArray(el)) {
//         inner(el);
//       } else {
//         res.push(el);
//       }
//     }
//   }
//   inner(arr);
//   return res;
// }

// console.log(flatten([1, [2, [3, 4]], 5]));

// function debounce(fn, delay) {
//   let timer;

//   return function (...args) {
//     clearTimeout(timer);

//     timer = setTimeout(() => {
//       fn(...args);
//     }, delay);
//   };
// }

// 1 Напистаь функцию sleep

// function sleep(ms) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// const sleep_test = async () => {
//   console.log("1");
//   await sleep(3000);
//   console.log("2");
// };

// sleep_test();

// const delay = (ms, str) => {
//   return new Promise((resolve) =>
//     setTimeout(() => {
//       resolve(str);
//     }, ms),
//   );
// };
// delay(5000, "hello").then((res) => console.log(res));

// должен вывести "A", потом через 1с "B"

// Посты

//cbacbebacacd
//abc

// function searchAllAnagramsInString(str, substr) {
//   const result = [];
//   const sortedSubstr = substr.split("").sort().join(""); // "abc"

//   const k = substr.length; // 3

//   for (let i = 0; i <= str.length - k; i++) {
//     // почему 12 - 3  str.length - k
//     const current = str.substring(i, i + k);

//     const sortedCurrent = current.split("").sort().join("");

//     if (sortedCurrent === sortedSubstr) {
//       result.push(i);
//     }
//   }

//   return result;
// }

// console.log(searchAllAnagramsInString("cbacbebacacd", "abc"));

// function getWindowSums(arr, k) {
//   let res = [];

//   for (let i = 0; i <= arr.length - k; i++) {
//     let sum = arr.slice(i, i + k);
//     res.push(sum.reduce((a, b) => a + b));
//   }
//   return res;
// }

// console.log(getWindowSums([1, 2, 3, 4, 5], 3));

let sorted = split("").toSorted().join("");
function isAnagram(a, b) {
  return a.sorted === b.sorted;
}

console.log(isAnagram("listen", "silent")); // true
isAnagram("hello", "world"); // false
isAnagram("aabb", "bbaa"); // truevvv
