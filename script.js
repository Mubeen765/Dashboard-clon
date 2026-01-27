 
    // --- Menu Interactions ---
    const megaMenuBtn = document.getElementById("megaMenuBtn");
    const megaMenu = document.getElementById("megaMenu");
    const userBtn = document.getElementById("userBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");

    megaMenuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      megaMenu.classList.toggle("hidden");
      dropdownMenu.classList.add("hidden");  
      mobileDrawer.classList.add("hidden");
    });

    userBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("hidden");
      megaMenu.classList.add("hidden");  
      mobileDrawer.classList.add("hidden");
    });

    mobileMenuToggle?.addEventListener("click", (e) => {
        e.stopPropagation();
        mobileDrawer.classList.toggle("hidden");
        dropdownMenu.classList.add("hidden");
        megaMenu.classList.add("hidden");
    });

    document.addEventListener("click", (e) => {
      if (megaMenu && !megaMenu.contains(e.target) && e.target !== megaMenuBtn) {
        megaMenu.classList.add("hidden");
      }
      if (dropdownMenu && !dropdownMenu.contains(e.target) && !userBtn.contains(e.target)) {
        dropdownMenu.classList.add("hidden");
      }
      if (mobileDrawer && !mobileDrawer.contains(e.target) && e.target !== mobileMenuToggle) {
        mobileDrawer.classList.add("hidden");
      }
    });

    // --- Sidebar & Accordion Logic ---
    function initSidebar() {
      const toggles = document.querySelectorAll('.menu-toggle');
      toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
          e.preventDefault();
          const submenu = toggle.nextElementSibling;
          const arrow = toggle.querySelector('.fa-angle-right');
          const icon = toggle.querySelector('i:first-child');

          if (submenu) submenu.classList.toggle('hidden');
          if (arrow) arrow.classList.toggle('rotate-90');

          if (!submenu.classList.contains('hidden')) {
             toggle.classList.add('text-blue-600');
             if(icon) icon.classList.replace('text-gray-400', 'text-blue-600');
          } else {
             toggle.classList.remove('text-blue-600');
             if(icon) icon.classList.replace('text-blue-600', 'text-gray-400');
          }
        });
      });

      // Mobile Sidebar Toggle
      const mobileBtn = document.getElementById('mobileMenuBtn');
      const sidebar = document.getElementById('sidebar');
      const overlay = document.getElementById('mobileOverlay');

      function toggleSidebar() {
        const isClosed = sidebar.classList.contains('-translate-x-full');
        if (isClosed) {
          sidebar.classList.remove('-translate-x-full');
          overlay.classList.remove('hidden');
          setTimeout(() => overlay.classList.remove('opacity-0'), 10);  
        } else {
          sidebar.classList.add('-translate-x-full');
          overlay.classList.add('opacity-0');
          setTimeout(() => overlay.classList.add('hidden'), 300);  
        }
      }

      if(mobileBtn) mobileBtn.addEventListener('click', toggleSidebar);
      if(overlay) overlay.addEventListener('click', toggleSidebar);
    }

    // --- ApexCharts Initialization ---
    var options1 = {
      series: [{
        name: '',
        data: [31, 40, 28, 51, 42, 109, 100]
      }, {
        name: '',
        data: [11, 32, 45, 32, 34, 52, 41]
      }],
      chart: {
        height: 350,
        type: 'area',
        toolbar: { show: false },
        parentHeightOffset: 0,
      },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth' },
      colors: ['#4f46e5', '#22c55e'],
      xaxis: {
        type: 'datetime',
        categories: [
          "2018-09-19T00:00:00.000Z", "2018-09-19T01:30:00.000Z", "2018-09-19T02:30:00.000Z",
          "2018-09-19T03:30:00.000Z", "2018-09-19T04:30:00.000Z", "2018-09-19T05:30:00.000Z", "2018-09-19T06:30:00.000Z"
        ]
      },
      legend: { show: false },
      tooltip: { x: { format: 'dd/MM/yy HH:mm' } },
      grid: { padding: { left: 0, right: 0 } }
    };

    if(document.querySelector("#apexchart")) {
        var chart = new ApexCharts(document.querySelector("#apexchart"), options1);
        chart.render();
    }

    var options2 = {
      series: [{
        name: '',
        type: 'column',
        data: [440, 505, 414, 671, 227, 413, 201, 352, 752, 320, 257, 160]
      }, {
        name: '',
        type: 'line',
        data: [23, 42, 35, 27, 43, 22, 17, 31, 22, 22, 12, 16]
      }],
      chart: {
        height: 350,
        type: 'line',
        toolbar: { show: false },
        parentHeightOffset: 0,
      },
      stroke: { width: [0, 4] },
      dataLabels: { enabled: true, enabledOnSeries: [1] },
      colors: ['#4f46e5', '#22c55e'],
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      legend: { show: false },
      yaxis: [{ title: { text: '' } }, { opposite: true, title: { text: '' } }],
      grid: { padding: { left: 0, right: 0 } }
    };

    if(document.querySelector("#apexchart2")) {
        var chart2 = new ApexCharts(document.querySelector("#apexchart2"), options2);
        chart2.render();
    }

    // --- Table Drag Scroll Logic ---
    const slider = document.getElementById('table-container');
    if (slider) {
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('cursor-grabbing');
            slider.classList.remove('cursor-grab');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('cursor-grabbing');
            slider.classList.add('cursor-grab');
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('cursor-grabbing');
            slider.classList.add('cursor-grab');
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1; 
            slider.scrollLeft = scrollLeft - walk;
        });
    }

    // --- Donut Chart Dropdown & Hover Logic ---
    const dropdownBtn = document.getElementById('dropdown-btn');
    const dropdownMenus = document.getElementById('dropdown-menu');
    const selectedMonth = document.getElementById('selected-month');
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    if(dropdownBtn) {
        dropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenus.classList.toggle('hidden');
        });

        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                selectedMonth.textContent = e.target.textContent;
                dropdownMenus.classList.add('hidden');
            });
        });

        document.addEventListener('click', () => {
            if(dropdownMenus) dropdownMenus.classList.add('hidden');
        });
    }

    const segments = document.querySelectorAll('.chart-segment');
    const centerLabel = document.getElementById('center-label');
    const tooltip = document.getElementById('tooltip');

    segments.forEach(segment => {
        segment.addEventListener('mouseenter', (e) => {
            const label = segment.getAttribute('data-label');
            const value = segment.getAttribute('data-value');
            const colorClass = segment.getAttribute('data-color');
            const bgClass = segment.getAttribute('data-bg');

            // Update Center Text
            if(centerLabel) {
                centerLabel.textContent = label;
                centerLabel.className = `text-xl font-bold transition-colors duration-200 ${colorClass}`;
            }

            // Update & Show Tooltip
            if(tooltip) {
                tooltip.innerHTML = `${label}: <span class="font-bold">${value}</span>`;
                tooltip.classList.remove('opacity-0');
                tooltip.className = `absolute top-10 z-10 text-white text-xs px-3 py-1.5 rounded-md shadow-lg whitespace-nowrap transition-all duration-200 ${bgClass}`;
                tooltip.classList.remove('opacity-0');
            }
        });

        segment.addEventListener('mouseleave', () => {
            if(centerLabel) {
                centerLabel.textContent = 'Ethereum';
                centerLabel.className = 'text-xl font-bold text-gray-300 transition-colors duration-200';
            }
            if(tooltip) tooltip.classList.add('opacity-0');
        });
    });

    // --- Weather Logic ---
    async function seeweather() {
        const nameRef = document.getElementById("city-input");
        const resultRef = document.getElementById("weather-result");

        if (!nameRef || !resultRef) return;

        const city = nameRef.value.trim();

        if (city === "") {
            resultRef.innerText = "Enter city to check";
            return;
        }

        resultRef.innerText = "Loading...";

        try {
            const checkresult = await fetch(`https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}`);
            const weather = await checkresult.json();

            if (weather && weather.current) {
                const currentTemp = weather.current.temp_c;
                const humidity = weather.current.humidity;
                const condition = weather.current.condition.text;

                resultRef.innerHTML = '';
                const citySpan = document.createElement('span');
                citySpan.className = 'font-bold';
                citySpan.textContent = city;

                resultRef.appendChild(citySpan);
                resultRef.appendChild(document.createTextNode(`: ${currentTemp}°C`));
                resultRef.appendChild(document.createElement('br'));

                const detailSpan = document.createElement('span');
                detailSpan.className = 'text-gray-500';
                detailSpan.textContent = `${condition}, ${humidity}% Hum.`;
                resultRef.appendChild(detailSpan);
            } else {
                resultRef.innerText = "City not found";
            }
        } catch (error) {
            resultRef.innerText = "Error fetching weather";
            console.error("Weather Fetch Error:", error);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        initSidebar();

        const weatherBtn = document.getElementById("check-weather-btn");
        const cityInput = document.getElementById("city-input");

        if (weatherBtn) {
            weatherBtn.addEventListener("click", seeweather);
        }

        if (cityInput) {
            cityInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    seeweather();
                }
            });
        }
    });
