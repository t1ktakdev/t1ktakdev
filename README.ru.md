# t1ktakdev

[English](README.md) · [Исходный код портфолио](https://github.com/t1ktakdev/student-portfolio)

Пишу инструменты для разбора непостоянных сбоев и организации рабочего стола Linux. На небольших учебных моделях проверяю, как объяснить пользователю ограничения системы и причины отказа.

## Когда что-то сломалось

- **[RouteWitness](https://github.com/t1ktakdev/RouteWitness)** сохраняет наблюдения за соединением до и после обрыва. В локальном отчёте можно отличить короткий пропуск от затяжного сбоя.
- **[ReproShot](https://github.com/t1ktakdev/ReproShot)** собирает журналы, сведения об окружении и состояние Git после неудачного запуска команды. Перед отправкой отчёт стоит просмотреть.
- **[ReproDeck](https://github.com/t1ktakdev/ReproDeck)** помогает разобрать ошибку и проверить предложенные изменения отдельно от исходной рабочей копии.
- **[ForgeBridge](https://github.com/t1ktakdev/ForgeBridge)** помогает работать с компьютером разработчика через MCP. Это экспериментальный проект с явными разрешениями и журналом действий.

## Niri и Wayland

| Задача | Инструмент |
| --- | --- |
| Сохранить плавающее окно видео в поле зрения | [niri-pip](https://github.com/t1ktakdev/niri-pip) |
| Переместить окно в заданную область | [niri-zones](https://github.com/t1ktakdev/niri-zones) |
| Описать рабочее пространство в файле TOML | [niri-workbench](https://github.com/t1ktakdev/niri-workbench) |

## Модели и учебные проекты

**[SpecWatt](https://github.com/t1ktakdev/SpecWatt)** моделирует три канала с общим лимитом мощности. В [веб-демонстрации](https://github.com/t1ktakdev/specwatt-experience) видно, почему система отклоняет запрос и оставляет защищённый канал включённым. Значения расчётные, а не показания реальной установки.

- [Теплица](https://github.com/t1ktakdev/iot-smart-greenhouse-cs224-2026) и [кампус](https://github.com/t1ktakdev/smart-campus-ai-cs224-2026): моделируемые показания, правила и журналы событий.
- [Support Hub](https://github.com/t1ktakdev/smart-support-hub) и [Security Desk](https://github.com/t1ktakdev/smart-security-desk): учёт сроков обслуживания и работа с учебными инцидентами.
- [Dordoi Cinema](https://github.com/t1ktakdev/dordoi-cinema): схема зала и оформление демо-билета по архивному расписанию, без оплаты и бронирования.

**Языки:** Rust, TypeScript, JavaScript и Python.
