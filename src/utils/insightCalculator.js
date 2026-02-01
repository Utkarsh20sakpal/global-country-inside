export const calculateRiskLevel = (population) => {
  if (population > 100000000) return 'High';
  if (population >= 20000000 && population <= 100000000) return 'Medium';
  return 'Low';
};

export const calculatePopulationPressure = (population) => {
  // Logic: Normalize population where ~200M is max pressure (100)
  // This represents the strain on resources relative to a "standard" large nation
  return Math.min(Math.round((population / 200000000) * 100), 100);
};

export const calculateEconomicExposure = (population, region) => {
  // Logic: Region-based market activity weight + Population scale
  const regionWeights = {
    'Europe': 0.9, // High market integration
    'Asia': 0.85,  // High production volume
    'Americas': 0.8, // Strong trade zones
    'Oceania': 0.6,
    'Africa': 0.5, // Emerging markets (lower current exposure)
    'Antarctic': 0.1
  };
  
  const baseWeight = regionWeights[region] || 0.5;
  // Logarithmic scale for population to represent market size utility
  const popLog = Math.log10(population + 1);
  const maxLog = Math.log10(1500000000); // Max approx population (China/India)
  const popScore = popLog / maxLog;

  // Weighted average: 60% Region, 40% Market Size
  return Math.round(((baseWeight * 0.6) + (popScore * 0.4)) * 100);
};

export const calculateCulturalDiversity = (languages) => {
  if (!languages) return 0;
  const count = Object.keys(languages).length;
  // Logic: More official languages = Higher diversity score
  // 1 language = 20, 5+ languages = 100
  return Math.min(count * 20, 100);
};

export const generateGlobalExposureSummary = (country) => {
    const ecoScore = calculateEconomicExposure(country.population, country.region);
    const risk = calculateRiskLevel(country.population);
    
    let narrative = `With an Economic Exposure Score of ${ecoScore}/100, ${country.name.common} `;
    
    if (ecoScore > 80) {
        narrative += "is a critical node in the global network, highly sensitive to international market fluctuations.";
    } else if (ecoScore > 50) {
        narrative += "maintains significant regional influence with moderate connectivity to global markets.";
    } else {
        narrative += "operates with relative independence, showing lower immediate susceptibility to global economic shocks.";
    }
    
    narrative += ` Given its ${risk} risk classification, strategic monitoring is advised.`;
    
    return narrative;
};
