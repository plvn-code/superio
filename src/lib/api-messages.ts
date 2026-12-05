import { defaultLang, isLang, type Lang } from "@/i18n/config";

/** Validation messages for the form API routes (the client sends its `lang`). */
const messages = {
  en: {
    invalid: "Invalid request.",
    name: "Please enter your name.",
    email: "Please enter a valid email.",
    short: "Your review is a little too short.",
    rating: "Please choose a rating.",
  },
  uk: {
    invalid: "Некоректний запит.",
    name: "Будь ласка, вкажіть ім’я.",
    email: "Будь ласка, вкажіть коректний email.",
    short: "Відгук трохи закороткий.",
    rating: "Будь ласка, оберіть оцінку.",
  },
  ru: {
    invalid: "Некорректный запрос.",
    name: "Пожалуйста, укажите имя.",
    email: "Пожалуйста, укажите корректный email.",
    short: "Отзыв слишком короткий.",
    rating: "Пожалуйста, выберите оценку.",
  },
  zh: {
    invalid: "请求无效。",
    name: "请输入您的姓名。",
    email: "请输入有效的邮箱地址。",
    short: "评价内容有点太短了。",
    rating: "请选择评分。",
  },
} satisfies Record<Lang, Record<string, string>>;

export function apiMessages(lang: unknown) {
  return messages[typeof lang === "string" && isLang(lang) ? lang : defaultLang];
}
