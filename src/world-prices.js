// World Bank GEP 2000, nominal historical benchmarks; game units normalized to 1965.
const years=[1965,1970,1975,1976,1977,1978,1979,1980,1981,1982];
const series={coffee:[100,115,144,315,517,359,382,347,309,291],sugar:[5,8,45,26,18,17,21,63,37,19,19],banana:[159,165,247,257,275,287,326,379,401,374,429],meat:[88,130,133,158,151,214,288,276,247,239,244],corn:[55,58,120,112,95,101,116,125,109,136],oil:[348,397,394,418,578,683,985,674,570,464,730]};
export function worldFactor(key,year){const a=series[({cane:'sugar',coconut:'oil',roastedCoffee:'coffee',canned:'corn'})[key]||key];if(!a)return 1;if(year<=years[0])return 1;if(year>=years.at(-1))return a.at(-1)/a[0];const i=years.findIndex(y=>y>=year),f=(year-years[i-1])/(years[i]-years[i-1]);return (a[i-1]+f*(a[i]-a[i-1]))/a[0];}
