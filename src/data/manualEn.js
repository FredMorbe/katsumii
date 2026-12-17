/* English manual, the reference for manualDe.js and manualZht.js. Rendered by
   components/ManualPage.vue; data/manual.js loads only the visitor's language.

   Block types inside `body`:
     "text"                         paragraph (**bold** marks interface labels)
     { h: "…" }                     subheading
     { ul: [...] } / { ol: [...] }  list
     { img: "name", alt: "…" }      Screenshots/opt/manual/name_{d|l}.webp
     { video: "name", alt: "…" }    Videos/manual/name_{d|l}.mp4 + .webp poster
     { note: "…" }                  callout */

export default [
  {
    id: "getting-started",
    title: "Getting started",
    description: "Install Katsumii, activate it, run the setup and find your way around.",
    articles: [
      {
        id: "installation",
        title: "Installation and requirements",
        body: [
          "Katsumii is a desktop app for Windows. Your journal is stored on your own computer, and no account or cloud service is needed to use it.",
          { note: "The Windows installer comes with your license: after purchase, Dodo Payments emails you the download link and your license key. You can also get both again in their customer portal." },
          { h: "System requirements" },
          { ul: [
            "Windows 10 or 11, 64-bit",
            "8 GB of memory",
            "1 GB of free storage, plus room for your screenshots and backups",
            "A display of 1440 × 900 or larger",
            "Internet for starting the demo, activating a license, checking for updates, API sync and live currency rates",
          ] },
          { h: "Where your data lives" },
          "The database, screenshots, backups and logs are kept in **%APPDATA%\\Katsumii** in your Windows user folder. To move to another computer, export a backup on the old one and import it on the new one (see **Backup and restore**).",
          "Katsumii never installs anything on its own. An update check is off by default; when you switch it on, a new version is only announced and the download opens in your browser.",
        ],
      },
      {
        id: "license",
        title: "Demo, licenses and editions",
        body: [
          "On first start you choose how to use Katsumii: start the 21-day demo, or enter a Lite or Professional license key that you already own. Both licenses are a one-time purchase.",
          { img: "onboarding-license", alt: "Setup step for choosing Demo, Lite or Pro" },
          { h: "What each edition includes" },
          { ul: [
            "**Demo** — every Professional feature for 21 days, limited to 1 account, 20 trades, 1 backtest session with 20 trades, 3 strategies, 10 screenshots and 2 reports",
            "**Lite** — unlimited trades and CSV imports, 3 active accounts, 3 backtest sessions, 6 strategies, 10 tags, core statistics and calendar, rule tracking and alerts",
            "**Professional** — no quantity limits, plus API sync, HTML reports, advanced analytics, Deep Chart and automatic backups",
          ] },
          "In Lite, archived items and inactive tags do not use up one of your slots.",
          { h: "Online check and offline use" },
          "Starting the demo and activating a key need an internet connection. A paid license is checked again every few days and keeps working offline for up to 7 days. After that the app stays locked until one online check succeeds. Your existing data always remains visible and exportable, whatever the license status.",
          "Manage the license under **Settings → License**: you can see the last online check, run it again, or deactivate the license on this computer. The key is stored only in the Windows keychain.",
          { img: "settings-license", alt: "License settings with status and unlocked features" },
          { note: "No trading data, journal content or screenshots are sent during license checks. The Privacy Policy lists what is transmitted." },
        ],
      },
      {
        id: "setup",
        title: "The setup wizard",
        body: [
          "The first start opens a short guided setup. Nothing is applied until you select **Finish** on the review step, and **Skip setup** takes you straight into the app.",
          { img: "onboarding-welcome", alt: "Welcome step with language selection" },
          { ol: [
            "**Language** — English, German or Traditional Chinese",
            "**License and legal** — choose demo or license, then confirm the legal documents",
            "**Modes** — which kinds of trading you do; only those tabs are shown",
            "**Instruments and experience** — the symbols to pre-load, how much the app should show, and whether loss limits are tracked",
            "**Preferences and theme** — currency, number, date and time format, light or dark, and a color for each mode",
            "**Your data** — a first account, strategy, tags and assets; optional goals and automatic backup",
            "**Review** — check everything and finish",
          ] },
          { img: "onboarding-modes", alt: "Setup step for choosing trading modes" },
          "**How much do you want to see?** offers **Max**, **Default** and **Compact**. You can change it later under **Settings → Appearance**, or switch single items on and off in each view.",
          { img: "onboarding-experience", alt: "Setup step for display density and loss limit tracking" },
          "After the setup, a short guided tour walks through the app. You can restart it at any time under **Settings → General**.",
        ],
      },
      {
        id: "interface",
        title: "The interface",
        body: [
          "Every screen is built from the same parts.",
          { img: "today", alt: "The Today view with top bar, sidebars, stats strip and status bar" },
          { ul: [
            "**Top bar** — the mode tabs, date, time and market session, a button that opens this manual, view switches, full screen and light/dark",
            "**Left sidebar** — **New Trade Entry**, **Quick Entry**, **CSV**, and all views grouped into Workspace, Tools and Management",
            "**Stats strip** — net P&L, trades, win rate, R, profit factor, averages and expectancy of the whole mode",
            "**Filter bar** — account, market session, strategy, color tag and period",
            "**Right sidebar** — this week and this month, account and strategy panels",
            "**Status bar** — API connection, last trade, backup schedule, command palette, activity and your edition",
          ] },
          { note: "The filter bar narrows the views below it. The stats strip and the right sidebar ignore it on purpose, so you always keep one fixed reference point." },
          "Use the view switch in the top bar to hide the stats strip, the sidebars or the clock. **Ctrl + B** collapses the left sidebar.",
        ],
      },
      {
        id: "modes",
        title: "The four trading modes",
        body: [
          "Katsumii keeps four kinds of trading strictly apart. Each mode has its own accounts, trades and statistics — nothing crosses over.",
          { video: "modes", alt: "Switching between Funded, Challenge, Personal and Backtest" },
          { ul: [
            "**Funded** — live prop-firm accounts you have already passed, with loss limits and payouts",
            "**Challenge** — evaluation accounts you are still trying to pass, with targets and progress",
            "**Personal** — your own money, with daily goals and withdrawals",
            "**Backtest** — practice sessions and replays without real capital",
          ] },
          "The views stay the same in every mode, so you only learn them once. Backtest has **Sessions** instead of accounts. Modes you do not use can be hidden under **Settings → Trading**.",
        ],
      },
      {
        id: "shortcuts",
        title: "Command palette and shortcuts",
        body: [
          "Press **Ctrl + K** to open the command palette. Type to search for a view or an action, move with the arrow keys and press Enter.",
          { img: "command-palette", alt: "The command palette" },
          { ul: [
            "**Ctrl + K** — command palette",
            "**Ctrl + N** — new trade",
            "**Ctrl + Enter** — save the open form",
            "**Ctrl + B** — show or collapse the left sidebar",
            "**/** — jump to the search field of the current view",
            "**Esc** — close a dialog",
            "**?** — list of shortcuts",
          ] },
        ],
      },
    ],
  },

  {
    id: "accounts",
    title: "Accounts",
    description: "Funded, challenge and personal accounts, their rules, payouts and copy groups.",
    articles: [
      {
        id: "add-account",
        title: "Add an account",
        body: [
          "Accounts are managed under **Management → Accounts**. Select the mode tab first — an account belongs to exactly one mode.",
          { img: "account-manager", alt: "The account manager with a list of funded accounts" },
          "**Add Account** starts a wizard. **Fresh Account** is for a new account without prior trades. **Existing Account** is for one you have already traded elsewhere: you enter the current balance, the distance to the loss limit and the winning days, so the journal matches your broker from day one.",
          { img: "account-wizard", alt: "Choosing between a fresh and an existing account" },
          { video: "add-account", alt: "Creating an account with the wizard" },
          { ol: [
            "**Basics** — name, broker, company, platform, account ID and color tag",
            "**Risk** — starting balance, loss limits and how they trail, targets and consistency",
            "**Activity** — inactivity rule and, where relevant, payout rules and copy group",
            "**Done** — review and create",
          ] },
          "You can save recurring setups as **Presets** and apply them as a template in the wizard. **Quick entry** opens the full form directly, without the steps.",
        ],
      },
      {
        id: "prop-rules",
        title: "Loss limits and account rules",
        body: [
          "Katsumii follows the rules you enter for each account and shows on the account card how much room is left.",
          { img: "accounts-funded", alt: "Funded account cards with loss limit monitoring" },
          { h: "Max loss limit (MLL)" },
          "The **trailing type** decides how the limit moves: **End Of Day**, **Realized PnL**, **Static** or **No Trailing**. Trailing on unrealized P&L cannot be tracked by a journal — for such accounts no limit is shown.",
          { h: "Daily loss limit (DLL)" },
          "The distance to the daily limit resets with every new trading day.",
          { h: "Winning days, consistency and profit goal" },
          "Winning days are days with a profit above the firm's threshold. The consistency rule limits how much of the total profit one day may contribute; if your best day exceeds it, the required profit goal is raised accordingly.",
          { h: "Inactivity" },
          "If an account has an inactivity period, Katsumii warns you when two days or fewer are left until the next trade is due.",
          { note: "Loss limit tracking is marked Beta. Distances and status are calculated from your own entries and may differ from your firm's count — do not rely on it alone for rule decisions. You can switch it off under Settings → Trading." },
        ],
      },
      {
        id: "progress",
        title: "Challenges: progress and passing",
        body: [
          "In **Challenge** mode every card shows balance, trading P&L, loss limits and progress towards the profit target.",
          { img: "accounts-challenge", alt: "Challenge cards, one of them passed" },
          "**Challenge Progress** opens one overview of target, max loss, daily loss and consistency, including the minimum number of trading days.",
          { img: "challenge-progress", alt: "Challenge progress dialog" },
          "When a challenge reaches its target, the card is marked **Passed**. From there you can convert it to a funded account: the trading constraints are carried over and can be edited, and the challenge is archived with its trades kept for statistics. A breached limit marks the account as failed; you can also set this by hand and restore it later.",
        ],
      },
      {
        id: "payouts",
        title: "Payouts and withdrawals",
        body: [
          "On a funded account, **Payout** records what actually happened: date and time, the amount you received after the profit split, and the amount taken from the account.",
          { img: "payout", alt: "Payout dialog of a funded account" },
          "Optionally set the max loss limit as it applies after the payout. Katsumii can also show a rule check before you save; it is a non-binding estimate, and you decide whether to record the payout.",
          "The last payout can be undone, which restores balance, winning days and limit correction to the state before it.",
          { h: "Personal withdrawals" },
          "Personal accounts have **Withdrawal** instead. It reduces the tracked balance and starts a new cycle for your personal goal; trading P&L and loss limits stay unchanged.",
          "Recorded payouts appear in the dashboard, together with what you spent on challenges and accounts.",
        ],
      },
      {
        id: "details",
        title: "Account details and corrections",
        body: [
          "**Account Details** shows balance, fees, payouts, available profit and a balance chart with the loss limit and profit goal.",
          { img: "account-details", alt: "Account details with balance chart" },
          "If your broker shows a different figure, correct it instead of inventing trades:",
          { ul: [
            "**Set Equity** — enter the balance your broker shows; the difference is booked as a correction",
            "**Set MLL** — adjust the loss limit, for example after the firm changed it",
            "**Edit Max Loss / Winning Days** — correct the distance and the winning day count",
          ] },
          "Trading P&L always stays your pure trading result, so payouts and corrections never distort how well you are trading.",
        ],
      },
      {
        id: "personal",
        title: "Personal accounts",
        body: [
          "Personal accounts have no prop-firm rules. You can still set your own limits and goals.",
          { img: "accounts-personal", alt: "Personal account cards" },
          "Each account can have its own loss limits and target. A **daily goal** and **daily max loss** for the Personal mode are set under **Settings → Trading**; leave a field empty to switch it off.",
        ],
      },
      {
        id: "archive",
        title: "Archive, delete and copy groups",
        body: [
          { h: "Archive or delete" },
          "**Archive** removes an account from your daily views and keeps all its trades. Whether archived accounts count in statistics is set under **Settings → Trading**.",
          { note: "Deleting an account also deletes all of its trades permanently. There is no undo — archive it instead if you are unsure, and make a backup first." },
          { h: "Copy groups" },
          "Accounts with the same copy group name form a group with one **leader**, the account you actually trade, and any number of **followers**. When you log a trade on the leader, you can write it to all followers; a review step lets you adjust size and P&L per account first. Follower accounts are hidden in the account view by default and reachable through the leader's card.",
        ],
      },
    ],
  },

  {
    id: "journal",
    title: "Logging trades",
    description: "The trade form, Quick Entry, open positions, screenshots and notes.",
    articles: [
      {
        id: "logging",
        title: "Log a trade",
        body: [
          "Open the form with **New Trade Entry** or **Ctrl + N**. Only account, P&L and strategy are required; the open date is pre-filled. Everything else is optional and makes later analysis sharper.",
          { img: "trade-entry", alt: "The trade entry form" },
          { ul: [
            "**P&L** — the realized result. Whether fees are already included depends on the broker's P&L setting (see **References**)",
            "**Open and close** — the date decides which day, week and session the trade counts towards; duration is calculated",
            "**Asset, timeframe, direction, size** — asset and broker together drive the automatic fee calculation",
            "**Initial risk** — the amount at risk, entered as a negative number; it is the basis for R multiples",
            "**Closed by** and **Would have been** — how you exited, and where the trade would have ended without your exit",
            "**Plan levels** — planned reward-to-risk, stop loss, take profit and pips",
          ] },
          "**Edit View** chooses which fields the form shows, separately for each mode.",
        ],
      },
      {
        id: "quick-entry",
        title: "Quick Entry",
        body: [
          "**Quick Entry** logs a trade without leaving the current view: account, P&L, strategy, times and one screenshot.",
          { video: "quick-entry", alt: "Logging a trade with Quick Entry" },
          { img: "quick-entry", alt: "The Quick Entry dialog" },
          "**Save as default** remembers account and strategy for the next entry. Without a close time, the opening day is used as the closing day.",
        ],
      },
      {
        id: "open-positions",
        title: "Open positions",
        body: [
          "A position that is still running is recorded on the **Open position** tab of the entry form. It has no result yet and counts in no statistic until you close it.",
          "Running positions appear above the trade log. **Update trade** adds to the position's history, moves stop or target, or closes it.",
          { img: "open-positions", alt: "Open position above the trade log" },
          "Katsumii can warn you when a running position has had no entry for a number of days; set this under **Settings → General**.",
        ],
      },
      {
        id: "tags",
        title: "Tags, mistakes, emotions and notes",
        body: [
          "The lower part of the form holds the context of a trade.",
          { img: "trade-entry-notes", alt: "Tags, color tag, mistakes, emotion and comment fields" },
          { ul: [
            "**Tags** — up to six free labels for setups or market conditions",
            "**Color tag** — a marker that shows in the table and calendar and can be filtered",
            "**Mistakes** — up to three per trade",
            "**Emotion** — one per trade",
            "**Comment** — free text",
          ] },
          "The lists of tags, mistakes and emotions are yours to edit under **Management → References**. Analysis shows which of them help and which cost you money.",
        ],
      },
      {
        id: "screenshots",
        title: "Screenshots and trade details",
        body: [
          "Each trade holds up to four chart screenshots. Pick a file or paste directly from the clipboard; the next slot appears once the previous one is filled.",
          "Open a trade to see all of its data in one place: timing, execution, risk, notes and screenshots. In the screenshot viewer, the arrow keys page through and Esc closes.",
          { img: "trade-details", alt: "Trade detail dialog" },
        ],
      },
      {
        id: "editing",
        title: "Edit, duplicate and presets",
        body: [
          "Trades are edited in the trade log. **Duplicate** creates a copy in which you change account, P&L and times; if the new account uses a different broker, the fees are recalculated where rates are stored.",
          { h: "Presets and defaults" },
          { ul: [
            "**Presets** fill recurring values such as asset, strategy, size and risk with one click",
            "**Save as default** keeps the current form values and fills them in again after every saved trade, separately for each mode",
          ] },
        ],
      },
    ],
  },

  {
    id: "import",
    title: "Import and sync",
    description: "Bring trades in from broker exports, a direct API connection or FXReplay.",
    articles: [
      {
        id: "csv",
        title: "CSV and Excel import",
        body: [
          "Open **CSV** in the left sidebar. TopstepX, Tradovate, Capital.com and XTB exports are recognised automatically; other files in CSV, TXT or XLSX format can be mapped by hand. The file is read on your computer and nothing is uploaded.",
          { video: "csv-import", alt: "Importing a broker export" },
          { h: "1. Upload" },
          "Choose the target account — it cannot be changed per row later — and drop the file.",
          { img: "csv-upload", alt: "Upload step of the CSV import" },
          { h: "2. Resolve issues" },
          "Assign unknown broker symbols to your assets. The pairs are remembered for future imports. **Advanced Mapping** lets you assign columns, date formats and the row mode — one trade per row, or single executions paired first in, first out or by order ID — and save the result as a preset.",
          { img: "csv-review", alt: "Resolving symbols before the review" },
          { h: "3. Review and import" },
          "Check every parsed trade, set strategy or tags for all selected rows and add screenshots. Duplicates of trades already in the journal and rows with problems are deselected. Only selected rows are imported.",
          { note: "Check the broker's P&L setting before importing: if it reports gross P&L, Katsumii deducts the mapped fees in all statistics." },
        ],
      },
      {
        id: "api-sync",
        title: "API sync",
        body: [
          "API sync is a Professional feature. It connects a broker or platform account and imports closed trades. Katsumii only reads — it never places, changes or cancels orders.",
          { img: "api-sync", alt: "Available API connectors" },
          { ul: [
            "**MetaTrader 5** — reads the account open in your running terminal; no password needed",
            "**ProjectX / TopstepX**, **Capital.com**, **OANDA** — connect with an API key",
            "**Bybit**, **Binance**, **Coinbase**, **NinjaTrader** (Beta) — read-only keys, or an add-on for NinjaTrader; each with its own limits, shown in the connection dialog",
          ] },
          "Open a provider, follow the instructions in the dialog, and map each broker account to a Katsumii account once. After that one click syncs it; trades already imported are skipped. Where the provider allows it, **auto sync** fetches new trades when the app starts and after a longer break.",
          { img: "api-sync-connect", alt: "Connection settings of an API connector" },
          "Keys are stored only in the Windows keychain, never in the database. Some providers do not offer read-only keys — the dialog says so, and you should treat such a key like a password.",
          { note: "A wrong broker timezone shifts trades to the wrong trading day. Check it when you set up the connection." },
        ],
      },
      {
        id: "fxreplay",
        title: "FXReplay import",
        body: [
          "In **Backtest** mode, **Import FXReplay** takes an FXReplay analytics export (CSV).",
          "Create a new session from the file or add the trades to an existing one, set strategy, starting balance and period, and note the hypothesis you are testing.",
        ],
      },
    ],
  },

  {
    id: "review",
    title: "Review",
    description: "Today, the trade log, the calendar and the written journal.",
    articles: [
      {
        id: "today",
        title: "Today",
        body: [
          "**Today** is the overview of the current trading day: net P&L, trades, win rate, average R:R, the day's P&L curve and one card per traded account with its distance to the limits.",
          { img: "today", alt: "The Today view" },
          "**Customize** switches individual tiles on and off. You can choose which view opens at start under **Settings → General**.",
        ],
      },
      {
        id: "trade-log",
        title: "Trade log and filters",
        body: [
          "**Trades** lists every trade of the current mode, grouped by period, as a table or as a screenshot grid. **Columns** chooses what the table shows.",
          { img: "trades", alt: "The trade log" },
          "The filter bar combines account, market session, strategy, color tag and period. What you pick there also narrows the dashboard, the analysis and the reports.",
        ],
      },
      {
        id: "calendar",
        title: "Calendar",
        body: [
          "The calendar colors each day by its net result and sums up each week. Small rings show the discipline rating of days you journaled.",
          { img: "calendar", alt: "Monthly calendar with daily and weekly results" },
          "Click a day to see its trades and screenshots and to read or write the journal entry for it.",
          { img: "calendar-day", alt: "Day log with the trades of one day" },
        ],
      },
      {
        id: "writing",
        title: "The journal",
        body: [
          "The journal has entries per **day**, **week** and **month**, free **notes** and notes on running **positions**.",
          { video: "journal", alt: "Writing a day entry" },
          "Next to the text you see the trades of that period with their screenshots and can insert them into the entry. Rate discipline and focus, mark whether you kept your rules, pick a mood and add tags.",
          { img: "journal-entry", alt: "A day entry next to its trades" },
          "**Template** saves an entry structure for reuse; the placeholders {{date}}, {{pnl}} and {{trades}} are filled when you insert it.",
          { h: "What your journal says" },
          "The overview shows how regularly you write and compares your results with your ratings, rules, tags and moods. These are patterns over your own days, not proof — small samples move a lot.",
          { img: "journal", alt: "Journal insights" },
        ],
      },
    ],
  },

  {
    id: "analytics",
    title: "Analytics",
    description: "Dashboard, analysis, Deep Chart and reports.",
    articles: [
      {
        id: "dashboard",
        title: "Dashboard",
        body: [
          "The dashboard summarises the current mode and filter: net P&L, equity curve, a mini calendar, trade breakdown, execution quality, your strongest day, session and strategy, and what the operation costs compared with what it paid out.",
          { img: "dashboard", alt: "The dashboard" },
          { ul: [
            "**BE threshold** — trades up to this amount count as breakeven and stay out of win rate and streaks",
            "**Exclude BE trades** — removes them from the dashboard entirely",
            "**Customize** — chooses which blocks are shown",
          ] },
          "Rest the mouse on a figure to see how it is calculated.",
        ],
      },
      {
        id: "analysis",
        title: "Analysis",
        body: [
          "**Analysis** looks for where your edge comes from. It needs a few dozen trades before it has much to say.",
          { img: "analysis", alt: "Edge summary and key metrics" },
          { ul: [
            "**Edge summary** — best tags, asset and timeframe, and the most harmful mistake",
            "**Key metrics** — extremes, profit factor, effective and planned R:R, expectancy, streaks, holding time and averages",
            "**Breakdowns** — by asset, timeframe, direction, mistake and mood, plus strategy and time window charts",
            "**Diagnostics** — rolling edge, result concentration, drawdown, Sharpe and Sortino",
            "**Sizing** — Kelly suggestion and position sizes per asset class",
          ] },
          { img: "analysis-charts", alt: "Holding time, position sizes and deep breakdowns" },
          "The advanced sections are part of Professional. A confidence marker and the trade count show how much a figure rests on — treat small samples with care.",
        ],
      },
      {
        id: "deep-chart",
        title: "Deep Chart",
        body: [
          "Deep Chart (Professional) is a large, configurable chart of your results.",
          { img: "deep-chart", alt: "Deep Chart comparing two accounts" },
          { ul: [
            "**Equity** — one cumulative curve over all accounts in the filter",
            "**Compare** — one curve per account or strategy",
            "**Drawdown** — distance from the previous high",
            "**Rolling** — win rate of the last trades, moving forward",
            "**Expectancy** — your curve against the average expectation per trade",
          ] },
          "Choose trade number or date as the x-axis and show values in your currency, in percent of account size, in R, or as percent of the max loss limit (True Capital). The correction switch includes or excludes payouts and manual adjustments.",
        ],
      },
      {
        id: "reports",
        title: "Reports",
        body: [
          "**Reports** (Professional) creates a self-contained HTML performance report with equity curve, drawdown and risk ratios, P&L distribution, time windows, a calendar heatmap and breakdowns by weekday, session and strategy.",
          { img: "reports", alt: "Export and reports view" },
          "The filters that are active apply to the report. Pick a light or dark report; the file works offline and can be printed to PDF from your browser.",
        ],
      },
    ],
  },

  {
    id: "backtesting",
    title: "Backtesting",
    description: "Test a strategy in separate sessions before you risk money.",
    articles: [
      {
        id: "sessions",
        title: "Backtest sessions",
        body: [
          "In **Backtest** mode, trades belong to sessions instead of accounts. Create a session under **Sessions** with a strategy, starting balance and period, or import one from FXReplay or CSV.",
          { img: "backtest-sessions", alt: "Backtest session list" },
          "Each session shows its own win rate, number of trades and result, so you can compare runs instead of reading one long list.",
          { note: "Deleting a session also deletes all of its trades and cannot be undone." },
        ],
      },
      {
        id: "results",
        title: "Read the results",
        body: [
          "Dashboard, calendar, analysis and Deep Chart work as in the other modes. Use the **session** filter to look at one run or several.",
          { img: "backtest-dashboard", alt: "Backtest dashboard" },
          "Backtest results never mix into your funded, challenge or personal statistics.",
        ],
      },
    ],
  },

  {
    id: "research",
    title: "Asset research",
    description: "Keep your thesis, levels and notes next to each instrument.",
    articles: [
      {
        id: "workspace",
        title: "The asset workspace",
        body: [
          "**Asset Analysis** collects your research per instrument. Pick the asset at the top; the tabs hold:",
          { ul: [
            "**News** — headlines with source, impact and your takeaway",
            "**Catalysts** — events that could move price, and afterwards what happened",
            "**Risks** — what can go wrong, its trigger and your response, arranged by likelihood and severity",
            "**Notes** — observations with tags and bias",
            "**Trades** — your execution history and performance on this asset",
          ] },
          "These are your own notes. Katsumii does not fetch news or prices for you and gives no recommendations.",
        ],
      },
      {
        id: "thesis",
        title: "Thesis and key levels",
        body: [
          "A **thesis** records what you believe, what must happen and what proves you wrong, with bull, base and bear case. Every save becomes a new version, so you can look back at what you thought at the time.",
          { img: "asset-thesis", alt: "A trade thesis with revision history" },
          "**Key levels** collects support, resistance, entry, target and invalidation prices or zones in one price map. Mark the decisive ones as high priority.",
          { img: "asset-levels", alt: "Key levels as a price map" },
        ],
      },
    ],
  },

  {
    id: "tools",
    title: "Trading tools",
    description: "Position size, risk to reward, equity simulation and more.",
    articles: [
      {
        id: "sizing",
        title: "Position size and R:R",
        body: [
          "**Tools** holds calculators that never write anything to your accounts.",
          { img: "tools", alt: "R:R visualizer and position size calculator" },
          "The **position size calculator** turns account balance, risk per trade and stop distance in ticks into a number of contracts, always rounded down. The **R:R visualizer** shows ratio, maximum loss and maximum gain of entry, stop and target. Fees are not included.",
          "**Edit View** hides the tools you do not need.",
        ],
      },
      {
        id: "simulator",
        title: "Equity simulator",
        body: [
          "The simulator plays through many possible sequences of the same statistics. Enter capital, win rate, reward-to-risk, number of trades and risk per trade, or take win rate and reward-to-risk from your own trades with **Apply Current Stats**.",
          { img: "tools-projector", alt: "Simulated equity curves" },
          "Below the chart you find the best and worst run, the longest losing streak and drawdowns. Use the worst run to size your risk.",
          { note: "A simulation shows possibilities, not forecasts or guarantees." },
        ],
      },
      {
        id: "converters",
        title: "Time, currency and contract specs",
        body: [
          { ul: [
            "**Timezone converter** — converts session times between zones, including daylight saving on the chosen date",
            "**Currency converter** — daily reference rates; it sends no request until you enable live rates, then fetches them from api.frankfurter.dev and caches them",
            "**Futures contract specs** — tick size, tick value, point value and session hours of common contracts, as a quick reference",
          ] },
        ],
      },
    ],
  },

  {
    id: "management",
    title: "Strategies, assets and references",
    description: "The lists behind your trade form and filters.",
    articles: [
      {
        id: "strategies",
        title: "Strategies",
        body: [
          "A strategy documents one setup: rules and entry criteria, plan values such as asset, session, tier, expected win rate, reward-to-risk and risk, up to four example screenshots and notes. Only the name is required.",
          { img: "strategies", alt: "A strategy with its rules and realized performance" },
          "The performance block compares what you expected with what the strategy actually delivered across all modes and the whole history. The default strategy is pre-selected for new trades. **Archive** hides a strategy from the lists but keeps it on its trades.",
        ],
      },
      {
        id: "assets",
        title: "Assets",
        body: [
          "Katsumii ships with a list of instruments. Switch on the ones you trade; only those appear in the trade form. You can add your own.",
          { img: "assets", alt: "The asset manager" },
          "For futures, **tick size** and **tick value** are needed when a CSV import has to calculate P&L from prices. The **symbol** is what the import matches contract names against.",
        ],
      },
      {
        id: "references",
        title: "Tags, brokers, emotions and time windows",
        body: [
          "**References** holds the remaining lists. Switching an entry off removes it from the dropdowns but keeps it on existing trades.",
          { img: "references", alt: "The reference manager" },
          { ul: [
            "**Tags**, **emotions** and **mistakes** — your own vocabulary",
            "**Brokers** — whether the reported P&L is **net** (fees included) or **gross** (fees subtracted on top), and futures fees per contract",
            "**Time windows** — named time slices such as the London open, used in filters and analysis",
          ] },
          { note: "A wrong net or gross setting puts every P&L of that broker off by the fees." },
        ],
      },
    ],
  },

  {
    id: "settings",
    title: "Settings and data",
    description: "Formats, appearance, rules, backups and troubleshooting.",
    articles: [
      {
        id: "general",
        title: "General",
        body: [
          "Language, start view, number, date and time format, currency, abbreviated amounts, inactivity alerts, the warning for stale open positions and the guided tour.",
          { img: "settings-general", alt: "General settings" },
        ],
      },
      {
        id: "appearance",
        title: "Appearance",
        body: [
          "Choose display density, what is shown next to P&L values (percent or R), the stats strip and right sidebar, backgrounds, base tones, mode colors and whether light and dark switch on a schedule.",
          { img: "settings-appearance", alt: "Appearance settings" },
        ],
      },
      {
        id: "trading",
        title: "Trading",
        body: [
          "Switch modes on and off, decide whether archived and copy follower accounts are shown and counted, turn loss limit tracking on or off and set the personal daily goal and daily max loss.",
          { img: "settings-trading", alt: "Trading settings" },
        ],
      },
      {
        id: "backup",
        title: "Backup and restore",
        body: [
          "All your data is on your computer, so a backup is your responsibility. Find everything under **Settings → Data & Backup**.",
          { img: "settings-backup", alt: "Backup and restore settings" },
          { ul: [
            "**Export Now** — a ZIP with the database and screenshots, in every edition",
            "**Import ZIP** — restores such a backup; it replaces the current data, so export first",
            "**Export CSV** — all trades as a table",
            "**Auto Backup** (Professional) — on a schedule, into a folder you choose, keeping the last few copies",
            "**Restore Last** — brings back the most recent automatic backup",
          ] },
          "Keep at least one backup outside this computer, for example on an external drive.",
          { note: "Reset Katsumii deletes all trades, accounts, screenshots and settings. Automatic backups are not deleted, but nothing else can be recovered." },
        ],
      },
      {
        id: "privacy",
        title: "Privacy and updates",
        body: [
          "Your trades, journal and screenshots stay on your computer. The app connects to the internet only for these things:",
          { ul: [
            "Starting the demo and activating or checking a license (license.yunamii.com)",
            "API sync, with the broker you connect",
            "Live currency rates, if you enable them",
            "The update check, if you enable it",
          ] },
          "The manual button opens this website in your browser. Under **Settings → About** you find the version, the update check and a local error log that you can copy or save for support.",
        ],
      },
      {
        id: "troubleshooting",
        title: "Troubleshooting",
        body: [
          { h: "Two figures do not match" },
          { ul: [
            "The stats strip and right sidebar ignore the filter bar; the views below follow it",
            "Breakeven trades are treated differently by some figures — the tooltip of each one says how",
            "Check the broker's net or gross setting if every trade is off by the fees",
          ] },
          { h: "A loss limit looks wrong" },
          "Check the trailing type and starting balance of the account, then correct with **Set Equity** or **Set MLL**. Missing or late trades change the result.",
          { h: "A CSV file is not recognised" },
          "Use **Advanced Mapping** and check the date format. Old .xls or HTML exports need to be saved as .xlsx or CSV first.",
          { h: "The license check fails" },
          "Check your internet connection and the computer clock, then use **Check again** under **Settings → License**.",
          { h: "Still stuck?" },
          "Write to info@katsumii.com. Attach the error log from **Settings → About** if the app reported an error.",
        ],
      },
    ],
  },
]
