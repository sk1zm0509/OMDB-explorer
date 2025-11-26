import NodeCache from "node-cache";

const cache = new NodeCache({
  stdTTL: 600, // 10 minutes
  checkperiod: 120, // cleanup every 2 minutes
  maxKeys: 100
});

export default cache;
