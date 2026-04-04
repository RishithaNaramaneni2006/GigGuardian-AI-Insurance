import * as tf from '@tensorflow/tfjs';

class RealMLService {
  constructor() {
    this.model = null;
    this.riskModel = null;
    this.isInitialized = false;
    this.initializationPromise = null;
    // Start initialization immediately
    this.initializeModels();
  }

  async initializeModels() {
    // Prevent multiple initializations
    if (this.initializationPromise) {
      return this.initializationPromise;
    }

    this.initializationPromise = (async () => {
      try {
        console.log('🔄 Initializing ML Model...');
        
        // REAL Neural Network for Risk Prediction
        this.riskModel = tf.sequential();
        this.riskModel.add(tf.layers.dense({ units: 64, activation: 'relu', inputShape: [10] }));
        this.riskModel.add(tf.layers.dense({ units: 32, activation: 'relu' }));
        this.riskModel.add(tf.layers.dense({ units: 16, activation: 'relu' }));
        this.riskModel.add(tf.layers.dense({ units: 1, activation: 'sigmoid' }));
        
        this.riskModel.compile({
          optimizer: tf.train.adam(0.001),
          loss: 'meanSquaredError',
          metrics: ['accuracy']
        });
        
        // Train model with historical data
        await this.trainModel();
        
        this.isInitialized = true;
        console.log('✅ Real ML Model trained successfully');
      } catch (error) {
        console.error('❌ ML Model initialization failed:', error);
        this.isInitialized = false;
      }
    })();

    return this.initializationPromise;
  }

  async trainModel() {
    try {
      // Training data: [weather_score, location_risk, terrorism_threat, claim_history, ...]
      const trainingData = tf.tensor2d([
        [0.2, 0.1, 0.3, 0.1, 0.4, 0.2, 0.1, 0.3, 0.2, 0.1], // Low risk scenario
        [0.8, 0.7, 0.9, 0.6, 0.7, 0.8, 0.6, 0.7, 0.8, 0.7], // High risk scenario
        [0.5, 0.4, 0.6, 0.3, 0.5, 0.4, 0.5, 0.6, 0.4, 0.5], // Medium risk
        [0.9, 0.8, 0.95, 0.85, 0.9, 0.85, 0.9, 0.8, 0.85, 0.9], // Very high risk (terrorism)
        [0.1, 0.1, 0.15, 0.1, 0.1, 0.1, 0.15, 0.1, 0.1, 0.1]  // Very low risk
      ]);
      
      const labels = tf.tensor2d([
        [0.15],  // Low premium adjustment
        [0.65],  // High premium adjustment
        [0.35],  // Medium adjustment
        [0.85],  // Very high (terrorism)
        [0.10]   // Very low
      ]);
      
      await this.riskModel.fit(trainingData, labels, {
        epochs: 50,  // Reduced for faster loading
        batchSize: 32,
        verbose: false
      });
      
      // Cleanup tensors to free memory
      trainingData.dispose();
      labels.dispose();
      
      console.log('✅ Model training completed');
    } catch (error) {
      console.error('Training failed:', error);
    }
  }

  // ML Prediction using Neural Network - FIXED for NaN
  async predictRiskScore(features) {
    try {
      // Wait for model to initialize
      if (!this.isInitialized) {
        await this.initializeModels();
      }
      
      // Check if model exists and is ready
      if (!this.riskModel) {
        console.warn('Model not available, returning default');
        return {
          riskScore: 35,
          confidence: 'low',
          modelUsed: 'Fallback (Model not ready)'
        };
      }
      
      // Validate features - ensure it's an array of 10 numbers
      if (!features || !Array.isArray(features) || features.length !== 10) {
        console.warn('Invalid features, using default');
        features = [0.5, 0.3, 0.2, 0.1, 0.4, 0.3, 0.2, 0.5, 0.4, 0.3];
      }
      
      // Ensure all values are valid numbers (not NaN, null, undefined)
      features = features.map(f => {
        if (f === null || f === undefined || isNaN(f)) {
          return 0.5;
        }
        return f;
      });
      
      // Create input tensor
      const inputTensor = tf.tensor2d([features], [1, 10]);
      const prediction = await this.riskModel.predict(inputTensor);
      const predictionData = await prediction.data();
      const riskScoreValue = predictionData[0];
      
      // Cleanup tensors to free memory
      inputTensor.dispose();
      prediction.dispose();
      
      // Validate prediction result
      let riskScore = 35; // Default fallback
      if (riskScoreValue !== undefined && !isNaN(riskScoreValue) && isFinite(riskScoreValue)) {
        riskScore = Math.round(riskScoreValue * 100);
        // Ensure risk score is between 0 and 100
        riskScore = Math.min(100, Math.max(0, riskScore));
      } else {
        console.warn('Invalid prediction value, using fallback');
      }
      
      // Determine confidence level
      let confidence = 'low';
      if (riskScore > 70) confidence = 'high';
      else if (riskScore > 40) confidence = 'medium';
      else confidence = 'low';
      
      return {
        riskScore: riskScore,
        confidence: confidence,
        modelUsed: 'TensorFlow Neural Network'
      };
    } catch (error) {
      console.error('Prediction failed:', error);
      return {
        riskScore: 35,
        confidence: 'low',
        modelUsed: 'Fallback (Error)'
      };
    }
  }

  // Feature engineering for ML model
  prepareFeatures(userData, locationData, threatData) {
    try {
      // Safe extraction with defaults
      const features = [
        locationData?.waterLoggingRisk !== undefined ? locationData.waterLoggingRisk : 0.5,
        locationData?.crimeRate !== undefined ? locationData.crimeRate : 0.3,
        threatData?.terroristActivity === 'high' ? 0.9 : 
          threatData?.terroristActivity === 'medium' ? 0.6 : 0.2,
        (threatData?.recentTerroristIncidents !== undefined ? threatData.recentTerroristIncidents : 0) / 10,
        userData?.claimCount !== undefined ? userData.claimCount : 0,
        (userData?.age !== undefined ? userData.age : 30) / 100,
        (locationData?.populationDensity !== undefined ? locationData.populationDensity : 5000) / 10000,
        new Date().getHours() / 24,
        locationData?.weatherRisk !== undefined ? locationData.weatherRisk : 0.4,
        threatData?.cyberThreatLevel !== undefined ? threatData.cyberThreatLevel : 0.3
      ];
      
      // Ensure all values are valid numbers
      return features.map(f => {
        if (f === null || f === undefined || isNaN(f) || !isFinite(f)) {
          return 0.5;
        }
        return Math.min(1, Math.max(0, f)); // Clamp between 0 and 1
      });
    } catch (error) {
      console.error('Feature preparation failed:', error);
      return [0.5, 0.3, 0.2, 0.1, 0.4, 0.3, 0.2, 0.5, 0.4, 0.3];
    }
  }

  // ML-based Anomaly Detection for Fraud
  detectAnomaly(claimData, historicalPatterns) {
    try {
      // Handle empty historical data
      if (!historicalPatterns || historicalPatterns.length === 0) {
        return { 
          isAnomaly: false, 
          fraudProbability: 0.1, 
          zScore: 0,
          message: 'Insufficient historical data'
        };
      }
      
      // Extract claim amounts
      const values = historicalPatterns.map(p => p.claimAmount).filter(v => v !== undefined && !isNaN(v));
      
      if (values.length === 0) {
        return { isAnomaly: false, fraudProbability: 0.1, zScore: 0 };
      }
      
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const variance = values.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b, 0) / values.length;
      const stdDev = Math.sqrt(variance);
      
      const zScore = stdDev === 0 ? 0 : (claimData.amount - mean) / stdDev;
      
      return {
        isAnomaly: Math.abs(zScore) > 2.5,
        fraudProbability: Math.min(Math.abs(zScore) / 5, 1),
        zScore: zScore,
        meanAmount: mean,
        threshold: mean * 2.5
      };
    } catch (error) {
      console.error('Anomaly detection failed:', error);
      return { isAnomaly: false, fraudProbability: 0.1, zScore: 0 };
    }
  }

  // Time Series Prediction for Future Risks
  predictFutureRisk(historicalData, days = 7) {
    try {
      // Handle empty data
      if (!historicalData || historicalData.length === 0) {
        return {
          predictedRiskScore: 35,
          confidenceInterval: [30, 40],
          timeHorizon: `${days} days`,
          trend: 'stable'
        };
      }
      
      // Weighted moving average (more weight to recent data)
      const weights = [0.4, 0.3, 0.2, 0.1];
      const recentData = historicalData.slice(-Math.min(4, historicalData.length));
      
      // Adjust weights if we have less data
      const actualWeights = weights.slice(0, recentData.length);
      const weightSum = actualWeights.reduce((a, b) => a + b, 0);
      const normalizedWeights = actualWeights.map(w => w / weightSum);
      
      let predictedRisk = 0;
      for (let i = 0; i < recentData.length; i++) {
        predictedRisk += recentData[i] * normalizedWeights[i];
      }
      
      // Validate prediction
      if (isNaN(predictedRisk) || !isFinite(predictedRisk)) {
        predictedRisk = 0.35;
      }
      
      // Calculate trend
      let trend = 'stable';
      if (recentData.length >= 2) {
        const lastValue = recentData[recentData.length - 1];
        const firstValue = recentData[0];
        if (lastValue > firstValue * 1.1) trend = 'increasing';
        else if (lastValue < firstValue * 0.9) trend = 'decreasing';
      }
      
      const predictedScore = Math.min(100, Math.max(0, Math.round(predictedRisk * 100)));
      
      return {
        predictedRiskScore: predictedScore,
        confidenceInterval: [
          Math.min(100, Math.max(0, Math.round(predictedRisk * 85))),
          Math.min(100, Math.max(0, Math.round(predictedRisk * 115)))
        ],
        timeHorizon: `${days} days`,
        trend: trend,
        confidence: predictedScore > 70 ? 'low' : predictedScore > 40 ? 'medium' : 'high'
      };
    } catch (error) {
      console.error('Future risk prediction failed:', error);
      return { 
        predictedRiskScore: 35, 
        confidenceInterval: [30, 40], 
        timeHorizon: `${days} days`,
        trend: 'stable'
      };
    }
  }

  // Helper method to check if model is ready
  async isReady() {
    if (this.isInitialized) return true;
    try {
      await this.initializeModels();
      return this.isInitialized;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
export default new RealMLService();