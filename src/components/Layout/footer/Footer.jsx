import React from "react";
import scss from "./Footer.module.scss";
import { IconButton } from "@mui/material";
import { DiscordFilled } from "@ant-design/icons";

const Footer = () => {
  return (
    <footer className={scss.footer}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.explore}>
            <p>Условия использования</p>
            <p>Политика конфиденциальности</p>
            <p>О нас</p>
            <p>Блог</p>
            <p>FAQ</p>
          </div>
          <div className={scss.description}>
            <p>
              TmdbMovie — уникальный сайт, предоставляющий увлекательную информацию
              о фильмах и сериалах. Здесь вы можете найти все необходимые
              сведения о любимых фильмах, актёрах, режиссёрах, рейтингах и
              многом другом. TmdbMovie обладает стильным и интуитивно понятным
              интерфейсом, который делает поиск кинематографических шедевров
              максимально удобным и приятным.
            </p>
          </div>
          <div className={scss.iconsWrapper}>
            <IconButton>
              <DiscordFilled className={scss.icon} />
            </IconButton>
            <IconButton>
              <DiscordFilled className={scss.icon} />
            </IconButton>
            <IconButton>
              <DiscordFilled className={scss.icon} />
            </IconButton>
            <IconButton>
              <DiscordFilled className={scss.icon} />
            </IconButton>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
