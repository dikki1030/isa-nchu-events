// Orthographic globe. Coastlines sampled from Natural Earth 1:110m Land (public domain).
// https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/
(()=>{
  const land=[[-88,-180,180],[-87,-180,180],[-86,-180,180],[-85,-180,-162.9,-143.1,180],[-84,-171.9,-169.5,-150.7,171.7],[-83,-153.2,-58.5,-57.5,166.5],[-82,-153.1,-61.8,-51.5,-43.5,-42.7,162.3],[-81,-60.2,-60.2,-51.5,-50.2,-148.7,-70,-35.2,160],[-80,-61.2,-59.7,-52.3,-43.3,-146.7,-76.2,-29.2,160.8],[-79,-162.9,-159.6,-50.1,-43.6,-155.4,-78,-35.9,164.5],[-78,-47.8,-45.5,-158.1,-74,-34.6,164.5],[-77,-158.3,-157.8,-149.2,-77,-29.6,163.5],[-76,-146.2,-68.4,-21.8,163.7],[-75,-139.3,-108.3,-105.2,-103.3,-100.3,-63.9,-17.2,165.2],[-74,-121.7,-119.9,-114.8,-113.4,-102.7,-61.2,-15.9,167.7],[-73,-103.5,-98.8,-89.7,-88.4,-68.9,-60.8,-14.7,170],[-72,-102.2,-98.4,-97.2,-96.7,-75,-68.7,-67.1,-61.4,-11.5,68.3,71.1,171.1],[-71,-72,-68.4,-67.8,-61.6,-7,-6.1,2.9,69,72.5,168.6],[-70,-71.7,-69.1,-68.5,-62.6,7.6,8.1,13.3,14,16.2,20.3,29.8,68.5,73.7,159.7],[-69,-71,-70.1,-68,-63.8,33.1,35.3,40.6,69.7,78.2,155.6],[-68,-67.5,-65.6,45.1,62.2,62.4,68.9,80.4,147.1],[-67,-67.4,-64.6,50.3,58.1,87.1,89,100.2,117.8,121.3,145.7],[-66,-65.6,-62.4,53,56.4,102.1,104.3,113.2,114.1,134.9,135.9],[-65,-63.8,-62.4],[-64,-60.2,-58.1],[-55,-71.1,-67,-66.8,-65.3],[-54,-73.2,-71.4,-71,-67.4],[-53,-74.5,-74,-70.3,-68.3,-73.4,-70.9],[-52,-61,-60.1,-59.7,-58.5,-75.1,-68.6],[-51,-75,-69.1],[-50,-75.5,-68.1],[-49,68.8,70,-75.6,-67.3],[-48,-75.3,-65.9],[-47,-74.2,-66.6],[-46,166.6,170.5,-74.9,-67.5],[-45,167.2,171.1,-74.5,-65.5],[-44,168.7,172,-73.1,-65.3],[-43,145.7,147.5,147.6,147.9,170.6,173.2,-74.3,-73.6,-72.9,-64.5],[-42,145.3,148.4,171.4,174.1,-74.1,-65],[-41,144.7,146,146.9,148.3,172.1,173.1,173.8,174,174.8,176.2,-73.9,-65,-64.2,-62.7],[-40,175,176.9,-73.7,-62.3],[-39,174.2,178.1,146.3,146.4,-73.3,-62.3],[-38,174.7,178.4,140.6,144.7,145,147.9,-73.5,-57.6],[-37,174.5,175.2,175.3,175.8,139.9,150,-73.1,-56.9],[-36,173.7,174.6,139.4,150.2,-72.7,-57.3],[-35,172.9,173.5,116.6,118.1,137.1,137.8,138.4,150.8,-72.3,-57.7],[-34,115,119.9,122.2,122.2,135.2,136.5,137.6,151.2,-71.9,-58.4,-58.3,-53.5,18.3,18.4,18.4,22.2],[-33,115.7,124.2,134.3,137.7,137.8,151.8,-71.6,-52.6,18.1,27.8],[-32,115.8,128.1,132.7,152.7,-71.5,-51.9,18.2,29.1],[-31,115.4,153.1,-71.7,-50.7,17.8,30.2],[-30,115,153.2,-71.4,-50.1,17.1,30.9],[-29,114.8,153.5,-71.5,-49.3,16.6,31.9],[-28,114.2,153.5,-71.1,-48.6,15.8,32.5],[-27,113.8,153.1,-70.8,-48.5,15.2,32.7],[-26,113.6,114,114.2,153.1,-70.8,-48.5,14.9,32.6],[-25,44.1,46.9,113.7,152.6,-70.6,-47.7,14.7,33.8],[-24,43.7,47.5,113.5,151.5,-70.5,-46.1,14.4,35.5],[-23,43.4,47.8,113.8,150.8,-70.3,-43.2,14.4,35.5],[-22,166,166.9,43.3,48.1,114,114.2,114.5,149.6,-70.2,-41.1,14.2,35.4],[-21,164.7,165.7,43.9,48.4,116.1,149.1,-70.1,-40.8,13.4,35],[-20,44.4,48.7,119.1,148.2,-70.2,-40.1,13,34.8],[-19,44.3,49.1,121.5,146.5,-70.3,-39.7,12.6,35.7],[-18,177.3,178.6,44,49.4,122.3,146.1,-71,-39.4,11.8,37],[-17,178.7,178.8,44.2,49.6,122.5,123.3,123.8,139,141,145.9,-72.2,-39.1,11.7,38.8],[-16,167.2,167.3,45.4,49.7,50.2,50.2,124.3,137.3,141.4,145.4,-74,-38.9,11.7,40.1],[-15,166.6,167.1,47.2,50.4,125,135.5,141.7,145.4,-75.6,-38.9,12.1,40.6],[-14,48,50.1,126.4,127.4,129.7,135.9,141.6,143.7,-76.3,-38.9,12.3,40.6],[-13,48.8,49.8,130.3,136.6,141.6,143.5,-76.6,-38.4,12.9,40.6],[-12,132.6,134.3,134.5,134.8,135.8,136,136.3,136.6,141.9,143.1,-77.2,-37.6,13.6,40.5],[-11,142.2,142.7,-77.8,-37,13.7,40.5],[-10,119.8,120.8,123.5,124.6,147.8,150.1,-78.3,-36,13.2,39.9],[-9,160.9,161.2,124.7,126.2,116.8,117.5,140.9,143.4,146.6,148.7,-78.7,-35.1,12.9,39.5],[-8,159,159.6,110.2,114.9,137.8,143.7,145.8,148,-79.4,-34.9,13.1,39.3],[-7,156.7,157.1,106.3,112.6,138.6,147.1,-80,-34.8,12.8,39.5],[-6,106,107.4,134.2,134.7,154.8,155.4,148.8,150.9,138.3,147.4,-81.2,-35.1,12.3,38.7],[-5,151.3,152.2,137,145.9,119.5,120.4,122.4,123.2,103.8,105.8,-81.3,-36.7,11.9,39.1],[-4,152.5,153,132.9,133.4,134.4,144.8,119.6,120.4,121.4,122.6,102.4,105.9,114.8,115.1,116.1,116.2,-81.1,-38.2,11.1,39.7],[-3,128.1,130.1,151.3,151.8,132.3,134.8,135.7,142,118.9,120.3,120.9,122.3,101.6,106.1,110.7,111.6,111.7,116.4,-80,-39.8,10.1,40.2],[-2,132.1,134.3,136.9,139.1,119.2,121.6,100.9,104.7,110.1,116.5,-80.8,-44.5,9.3,41],[-1,130.6,134.1,119.4,120.5,121.4,122.8,123,123.3,100.3,103.9,109.4,117.2,-80.8,-48.6,-48.3,-46.4,8.8,42],[0,119.8,120.1,127.6,128,99.5,103.8,109,117.5,-80.2,-50.5,9.2,42.9],[1,120.5,121.8,124.2,124.9,127.4,128.7,99,102.8,109,118.9,-79.5,-50,9.5,44],[2,127.8,128,98.3,101.8,109.7,109.7,111.2,117.9,-78.6,-50.5,9.6,45.5,102.5,104.1],[3,97.4,99.8,112.4,117.5,-77.7,-50.9,9.8,46.7,101.3,103.5],[4,96.3,98.7,113.8,117.8,-77.4,-51.2,8.9,47.6,100.7,103.4],[5,95.4,97.7,114.8,118.9,-77.4,-52.4,-9.2,-5.8,-3.4,-1.1,5.3,48.3,100.4,103.3],[6,116.1,117.7,124.5,125.7,80.3,80.5,-77.3,-57.2,-55.3,-54.9,-10.5,1.3,4.6,49,100.3,102.5],[7,122,122.2,124,125.6,125.9,126.5,79.8,81.7,-77.7,-58.5,-12,49.5,99.6,100.9],[8,122.3,126.4,79.7,81.6,-81.7,-80.4,-78.4,-59.1,-13,50,77.5,77.6,98.3,98.4,98.9,100.3],[9,125.5,126.3,79.9,81,117.6,118.1,-83.6,-82.2,-81.8,-81.7,-80.7,-77.8,-76.4,-60.8,-13.3,50.5,76.6,78.5,98.3,100,104.9,105.7],[10,-61.8,-61.8,122.6,123.7,118.7,119,-85.7,-85,-84.8,-83,-75.6,-72,-71.2,-62.4,-14.3,50.8,76.2,79.2,98.5,99.2,105,106.9],[11,123.9,124.1,119.3,119.6,122,122.9,124.4,125,-85.8,-83.7,-75,-71.6,-71.3,-68.4,-15.1,43.6,47.2,51,75.9,79.9,98.6,99.5,103.2,108.4],[12,124.7,125.5,-86.7,-83.7,-72.2,-71.2,-70.1,-69.9,-16.4,43.3,50.7,51.1,75.3,79.9,98.4,99.9,102.7,109.2],[13,120.6,121.5,123.3,124.2,-87.6,-87.5,-87.3,-83.5,-16.8,42.6,43.3,45.3,74.8,80.3,98.5,100.1,100.9,109.3],[14,120.6,123.5,-91.4,-83.4,-16.9,41.7,43.1,47.9,48,48.7,74.6,80.2,98,109.2],[15,120.1,121.5,-92.7,-83.2,-17.1,40.4,42.8,50.6,74.2,80,97.8,108.9],[16,119.9,121.8,-97.6,-95.5,-94.1,-88.9,-86,-86,-16.5,39.2,42.8,52.2,73.5,80.9,94.3,95.8,97.6,108.3],[17,120.4,122.5,-100.4,-88.2,-16.4,38.9,42.4,54.1,54.5,54.9,73.3,82.2,94.5,107.1],[18,120.5,122.2,-67.2,-65.8,-78,-76.3,-71.7,-71.2,-102.6,-88.2,-16.2,38.4,41.6,56.4,73.1,83.6,94.4,106.4],[19,-72.7,-69.1,108.6,110.5,-155.8,-155.6,-104.4,-96,-91.2,-87.6,-16.2,37.4,41.1,57.7,72.9,84.6,93.8,105.7],[20,109.8,110.8,-155.9,-155.2,-77.6,-74.6,-105.5,-96.6,-90.5,-87.5,-16.3,37.1,40.4,57.7,72.8,86.2,93,106.1],[21,-156.6,-156.6,-78.4,-75.6,-105.3,-97.3,-90.3,-86.8,-17.1,37.2,39.3,58.8,70.3,71.8,72.7,87,92.2,107.2,109.6,110.7],[22,-159.7,-159.3,-84.8,-84,-80.5,-77.6,120.7,120.8,-105.6,-97.7,-16.8,36.9,39,59.6,69.3,89,89.3,89.8,89.9,90.4,91.9,113.1],[23,-83.1,-80.3,120.2,121.3,-110.1,-109.6,-106.2,-97.8,-16.3,35.7,38.8,59.2,69.1,116.2],[24,-77.9,-77.5,120.4,121.6,-110.9,-109.9,-107.2,-97.7,-15.7,35.6,38.1,57.2,67.4,117.8],[25,-78.3,-77.8,121.2,121.9,-112.2,-110.8,-108.3,-97.5,-14.9,34.8,37.2,50.7,50.8,51.5,54.9,56.4,66.8,119],[26,-77.3,-77.1,-112.3,-111.4,-109.4,-97.2,-81.8,-80.1,-14.6,34.2,36.5,50.1,51,51.4,56,56.4,57.3,119.7],[27,-77.8,-77.7,-114.1,-112,-110.2,-97.4,-82.4,-80.1,-13.5,33.7,35.9,49.6,53.2,55.9,56.9,120.4],[28,-114.3,-112.8,-111.2,-96.9,-82.8,-80.5,-12.7,33.2,33.6,34.2,35.2,48.7,51.4,121],[29,-114.6,-113.5,-112.2,-95.3,-82.9,-80.9,-10.6,32.6,32.8,34.6,34.8,48.2,50.8,121.9],[30,-115.8,-114.5,-112.8,-89.5,-85.6,-84.3,-83.9,-81.3,-9.6,48.6,49.5,49.6,50.2,121.8],[31,-116.4,-114.8,-113.2,-81.4,-9.8,17.2,20,28.5,29.2,31.9,32,33.3,33.8,121.9],[32,130.4,131.5,-116.9,-80.9,-9.5,15.4,20,24.1,34.7,121.6],[33,132.4,133.1,129.6,131.9,-117.3,-79.5,-8.9,12,35.1,120.9],[34,132.9,133.2,133.5,134.7,130.7,132.4,135.1,136.5,-118.5,-78,-7.1,10.3,35.5,120.4],[35,32.3,34,24.7,26.1,132.2,139.9,-120.7,-76.2,-6.3,10.8,36,119.2,126.4,128.7],[36,136,140.7,-121.6,-75.8,-5.7,-5.3,0,10.6,36,120.4,126.4,129.5],[37,14.3,15.3,136.5,137.1,137.6,140.9,-122.2,-76.3,-8.9,-7.6,-6.9,-1.8,6,7.5,8.6,10.2,10.8,11.1,21.6,22.9,27.4,122.5,126.8,129.4,50.7,53.8],[38,12.5,15.4,139.1,141,-122.8,-76.5,-75.8,-75.4,-8.8,-0.6,15.7,16.1,21.2,24,26.6,118.4,124.9,128.8,49,53.7],[39,8.7,8.9,139.8,141.7,-123.7,-76.4,-76.3,-75.3,-74.9,-74.8,-9.5,-0.1,16.1,17.1,20.5,23,26.8,117.8,121.2,121.5,125.2,127.8,49.1,53.8],[40,8.4,9.8,140,141.9,-124.1,-74.1,-9,0,15.4,16.6,18.1,18.4,19.8,22.7,23.3,24,26.8,119.8,121.7,127.9,49.5,53.1],[41,8.9,9.4,140.2,141.5,-124.2,-73.5,-73.2,-72.1,-8.8,0.8,13.8,17.2,19.4,27.6,29.1,38.2,38.7,129.7,49.3,54.7],[42,8.6,9.5,139.9,141.3,143.2,143.2,-124.2,-70.6,-70.1,-70,-9,3,11.7,15.1,19.1,28,33.4,35.3,41.7,130,48.4,52.5,53.3,53.8],[43,9.4,9.4,140.1,144.1,-124.4,-70.7,-9.4,3.1,10.5,13.9,17.3,27.9,40.9,131.8,132.6,134,47.5,51.8],[44,141.5,144.5,144.7,145.4,-124.1,-69,-66.1,-64.7,-1.4,8.1,9.9,12.8,15.5,28.6,39.1,135.5,47.3,50.9],[45,141.8,142.6,-124,-67.1,-65,-62,-1.3,12.4,13.8,14.1,14.9,29.5,33.5,35.6,37,136.7,47.1,51.3],[46,-63,-62.7,142.1,142.1,-124,-63.9,-61.4,-59.9,-1.2,30.3,33.4,35,38,137.9,48.8,53.2],[47,-64.1,-64,-55.9,-55.2,-54.1,-52.9,141.9,143.4,-124.1,-70.9,-70.2,-64.8,-60.5,-60.5,-2.2,37.4,39,138.6,51.1,51.4],[48,-59.2,-52.9,142,142.6,-124.6,-123.1,-122.5,-69.7,-69,-65.1,-4.5,139.6],[49,-125.8,-123.9,-58.6,-53.6,141.9,143,144.5,144.6,-122.8,-68.6,-66.9,-64.6,-1.7,140.2],[50,-128.1,-125.5,-57.8,-56.7,-56.4,-55.7,142.1,144.1,-5.4,-5.2,-124.9,-66.7,1,140.5],[51,-57.1,-55.9,142.2,143.5,-4.6,1,-127.5,-58.9,1.9,140.6],[52,141.6,143.2,-9.8,-7.6,-5.2,1.4,-127.9,-81.2,-78.9,-56,4.1,141.2,156.3,158.2],[53,-132.5,-132,141.7,143.2,-9.2,-6.2,-4.7,0.4,-129.2,-81.9,-78.7,-55.7,4.7,141.3,156,158.8],[54,-133.2,-131.8,142.4,142.8,-9.5,-6.1,-3,-0.2,-130,-82.3,-79.1,-57,8.8,13.8,14.7,137.2,138.5,140.2,155.8,160.3],[55,-7.8,-6.4,11.7,12.2,-5,-1.4,-163.9,-162.3,-130.8,-82.3,-78.7,-58.3,8.5,9.9,20.5,135.6,155.5,162],[56,11.9,12.4,-5.6,-3.1,-160.7,-158.4,-132.1,-87.3,-77,-61,8.1,10.2,12.7,14.5,21.1,137.2,155.6,162.1],[57,-154.5,-153.3,-6.1,-2.2,-158.7,-156.5,-133.3,-89.7,-76.6,-61.4,8.4,10.3,12.1,16.4,21.3,138.8,156.2,163.1],[58,-5.6,-3.6,-157.6,-154.6,-134,-92.8,-77.3,-62.3,11.5,16.7,24.4,140.5,158,162],[59,-162,-160.5,-160.3,-153.5,-138.8,-94.7,-78.3,-69.3,-66,-63.4,5.5,9.6,10.9,17.9,23.4,142.1,151.3,153.8,159.7,163],[60,-167,-165.6,-164.2,-152.7,-151.7,-148,-144,-143.9,-142.2,-94.6,-77.4,-69.6,-65.1,-64.3,5.3,18.7,22.7,24.1,29.1,154.6,161.3,165.5,166,167,170.1,170.4],[61,-165.4,-151.3,-150.5,-94.1,-77.8,-69.6,5.1,17.5,21.4,156.1,159.8,161.2,163.4,172.3,-48.5,-42.9],[62,-80.3,-79.4,-165.8,-93.2,-78,-72.7,-66.6,-66.2,5,17.5,21.4,162.9,164.2,175.4,-49.6,-42.5],[63,-169.6,-169.4,-164.7,-90.8,-71.2,-67.6,-66.4,-64.9,7.1,18.4,21.4,179.3,-50.8,-42.2],[64,-86.4,-83.3,-83,-81.6,-81.4,-80.7,-22.7,-16.4,-160.9,-90,-72.8,-65.1,9.6,20.6,22.8,36.6,37.1,178.4,-51.9,-40.8],[65,-86.2,-83.5,-23,-13.8,-180,-180,-176,-172.5,-166.8,-87.2,-78.2,-66.8,-63.9,-63.9,11.2,21.2,25,34.9,36.9,37.7,40.2,180,-52.2,-40.4],[66,-23.9,-21.2,-19.8,-17.8,-17.8,-14.7,-180,-179.3,-178.8,-169.9,-167,-86.1,-74.2,-68.1,-66.1,-62.4,12.5,23.9,23.9,34.6,38.4,38.4,41,180,-53.5,-36.3],[67,-180,-175,-174.6,-173.4,-163.3,-81.7,-73,-63.5,13.8,41.1,44.2,45.6,47.9,72.2,74,180,-53.6,-33.8],[68,-76.9,-75.1,-180,-177,-165.3,-115,-108.1,-102.8,-98.5,-96.1,-95.6,-88.3,-86.2,-81.8,-73.2,-66,15.2,40.1,44.1,46.5,50.2,73.4,74.8,180,-53.3,-32.1],[69,-98.6,-98.1,-97.4,-95.8,-164.2,-137.6,-136.3,-117.5,-94.3,-90.5,-89.7,-88.7,-85.6,-81.3,-113.8,-107.8,-104.8,-102.2,-76.6,-67.7,17.4,36.7,61,65.6,68.4,72.6,74.8,169,170.8,179.9,-51.2,-25.9],[70,-98.4,-97.7,-162.6,-145,-144.8,-142.8,-131.1,-129.5,-128.4,-126.7,-124.7,-124.4,-96.2,-91.9,-117.1,-101,-85.2,-79.3,-78.6,-67.8,20.1,30.3,67.2,72.7,73.9,159.8,170.4,171.6,-54.7,-22.7],[71,178.8,180,-180,-178.2,-157.6,-154.8,-96.4,-92.5,-117.9,-104.5,-89,-71.3,-123.2,-122.6,53.5,56.9,24.5,25.8,26.5,29,66.7,72.5,73.8,130.5,131.5,152.4,156.3,157.4,-52.6,-25.3,-24.6,-21.9],[72,-118.9,-108.5,-107.8,-105,-90.1,-74.9,-100.9,-96.7,-125.8,-120.1,51.5,55.5,68.6,72.5,74.6,75.6,76.4,80.7,81.2,128.5,139.5,149.8,-55.4,-23.3],[73,-116.6,-114.3,-108.3,-106.3,-105.9,-105.1,-80.2,-76.3,-89.5,-86.4,-85.2,-81.1,-100.9,-98,-96,-91.9,-124.8,-117.5,53,56.4,69.8,70.3,80.6,122.4,123.2,128.6,-55.4,-23],[74,-95,-91.6,-124.5,-116.9,54.2,58,86.7,110.9,-56.5,-21],[75,146.9,150.5,-96.7,-93.6,137.8,144.5,-100.5,-98.2,-112.6,-106.4,55.7,60.7,-92.5,-79.9,87,112.6,-58.3,-20.4],[76,137.9,142.1,-102.5,-97.7,-116.6,-112.2,-109.9,-108,-107,-106.6,59.9,66.5,-93.2,-90.6,-122.1,-120.5,93.2,96.4,97,113.8,-60.8,-19.8],[77,-96.9,-94.3,-120.7,-116.3,101.3,106.6,15.1,17.2,-89.2,-79.6,-78.9,-77.9,-71.4,-18.5],[78,-112.9,-109.9,21.3,23.8,-97.8,-96.2,-101,-99.8,99.5,100.6,13.3,18.6,-86,-77.3,-73.1,-19.7],[79,-105.4,-102.3,100.9,104.1,11.1,21.4,95.4,100,-93.9,-87.3,-85.4,-76.2,-68.7,-19.4],[80,13.1,13.2,15.5,17.2,18.1,27.3,92.7,99.7,-96.5,-87.4,-86.7,-70.8,-67.1,-17.9],[81,93.7,96.9,-94.3,-91.8,-89.7,-67.5,-64.8,-13.9],[82,-90.8,-63.9,-60.6,-53.4,-52.5,-46.9,-46,-26.7,-23.5,-22.7],[83,-81.3,-65.4,-44.7,-23]];
  const canvas=document.querySelector('#earth'),ctx=canvas.getContext('2d');
  // Airport positions from OurAirports. One-stop options verified on the linked airline pages.
  const cities=[["Hyderabad",78.4299,17.2313,"HYD"],["Mumbai",72.8679,19.0887,"BOM"],["Kolkata",88.4476,22.654,"CCU"],["Bengaluru",77.7063,13.1979,"BLR"],["New Delhi",77.0952,28.5556,"DEL"],["Chennai",80.1693,12.99,"MAA"],["Ahmedabad",72.6347,23.0772,"AMD"],["Kochi",76.4008,10.151,"COK"],["Thiruvananthapuram",76.92,8.4819,"TRV"]];
  const hubs={
    SIN:['Singapore',103.994,1.364,'新加坡'],KUL:['Kuala Lumpur',101.71,2.745,'吉隆坡'],
    HKG:['Hong Kong',113.918,22.308,'香港'],HAN:['Hanoi',105.806,21.221,'河內'],
    BKK:['Bangkok',100.75,13.69,'曼谷'],DMK:['Bangkok',100.607,13.913,'曼谷'],
    MNL:['Manila',121.019,14.509,'馬尼拉']
  };
  const airlines={
    SQ:['Singapore Airlines','SIN'],MH:['Malaysia Airlines','KUL'],CX:['Cathay Pacific','HKG'],
    VN:['Vietnam Airlines','HAN'],VJ:['VietJet Air','HAN'],TG:['Thai Airways','BKK'],
    FD:['Thai AirAsia','DMK'],SL:['Thai Lion Air','DMK'],PR:['Philippine Airlines','MNL'],
    AK:['AirAsia','KUL'],TR:['Scoot','SIN']
  };
  // Selected same-carrier itineraries. Check schedules for the actual travel date.
  const options={
    HYD:['TG','CX','VN','FD','SQ'],BOM:['CX','TG','VN','PR','SL','SQ'],
    CCU:['FD','TG','SL','SQ'],BLR:['MH','AK','CX','TG','VN','FD','SL','SQ'],
    DEL:['VJ','VN','CX','TG','SL','SQ'],MAA:['CX','TG','FD','SL','SQ'],
    AMD:['VN','TG','FD','SL','SQ'],COK:['SQ','MH','FD'],TRV:['MH','TR']
  };
  let stop;
  const destination=['Taoyuan',121.233,25.08],rad=Math.PI/180,pi=Math.PI;
  let origin=cities[0],yaw=99,pitch=22,nowT=0,raf,last=0,visible=true,drag,manual=false;
  const controls=document.querySelector('.flight-controls'),caption=controls.querySelector('.origin');
  const zh=document.documentElement.lang==='zh-Hant';
  const schedule=document.querySelector('.route-note a');
  const connection=document.querySelector('.connection'),hubLabel=connection.querySelector('small');
  let option=0;
  schedule.textContent=zh?'查詢航線 ↗':'Check routes ↗';
  document.querySelector('.route-note span').textContent=zh?'轉機一次 · 抵達桃園機場':'One stop to Taiwan Taoyuan';
  connection.querySelectorAll('button').forEach((b,i)=>{
    b.setAttribute('aria-label',zh?['上一個轉機選項','下一個轉機選項'][i]:['Previous connection','Next connection'][i]);
    b.onclick=()=>{
      const count=options[origin[3]].length;
      showAirport(origin,true,(option+(i?1:-1)+count)%count);reset();
    };
  });
  let start=0,stopped=false;
  function showAirport(c,byHand=false,index=0){
    option=index;
    const list=options[c[3]],code=list[index],[airline,hub]=airlines[code];
    stop=hubs[hub];
    connection.querySelector('strong').textContent=airline;
    hubLabel.textContent=(zh?'經'+stop[3]:'via '+stop[0])+' · '+(index+1)+' / '+list.length;
    schedule.href=code==='SQ'?'https://www.singaporeair.com/in/en/plan-travel/destinations/flights-from-'+(c[3]==='DEL'?'delhi':c[0].toLowerCase())+'-to-taipei/':'https://www.flightroutes.com/'+c[3]+'-TPE';
    origin=c;start=nowT;
    if(byHand){stopped=true;caption.setAttribute('aria-live','polite')}
    caption.querySelector('strong').textContent=c[0];
    caption.querySelector('small').textContent=c[3]+' → '+hub+' → TPE   ·   '+(cities.indexOf(c)+1)+' / '+cities.length;
    if(!paused)caption.animate([{transform:'translateY(4px)',opacity:.45},{transform:'none',opacity:1}],300);
  }
  function step(delta){
    showAirport(cities[(cities.indexOf(origin)+delta+cities.length)%cities.length],true);reset();
  }
  controls.querySelector('.previous-port').onclick=()=>step(-1);
  controls.querySelector('.next-port').onclick=()=>step(1);
  controls.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  };
  showAirport(cities[Math.floor(Math.random()*cities.length)]);
  function reset(){yaw=(origin[1]+destination[1])/2;pitch=21;manual=false;render()}
  document.querySelector('.recenter').onclick=()=>{stopped=false;start=nowT;caption.removeAttribute('aria-live');reset()};
  const point=(lng,lat)=>[Math.cos(lat*rad)*Math.sin(lng*rad),Math.sin(lat*rad),Math.cos(lat*rad)*Math.cos(lng*rad)];
  const pins=cities.map(c=>point(c[1],c[2]));
  const points=[];
  for(const [lat,...xs] of land){
    const step=1.1/Math.cos(lat*rad);
    for(let k=0;k<xs.length;k+=2)for(let lng=xs[k]+step*.36;lng<xs[k+1];lng+=step)
      points.push(point(lng,lat));
  }
  const circle=(x,y,r,color)=>{
    ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fillStyle=color;ctx.fill();
  };
  const dark=()=>document.documentElement.dataset.theme==='dark';
  const globeGrad=ctx.createRadialGradient(254,193,5,350,350,283);
  globeGrad.addColorStop(0,'#285777');globeGrad.addColorStop(.68,'#0b2944');globeGrad.addColorStop(.94,'#09162f');globeGrad.addColorStop(1,'#37677a');
  let journey=0;
  canvas.addEventListener('journey',e=>{journey=e.detail;render()});
  function render(){
    const base=yaw+(manual?0:Math.sin(nowT*.32)*5);
    const delta=120.68-base;
    const night=dark(),a=rad*(base+journey*(delta-360*Math.round(delta/360))),b=(pitch+(24.12-pitch)*journey)*rad;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const R=279;
    function project([x,y,z],radius=R){
      const rear=z*ca+x*sa;
      return [350+radius*(x*ca-z*sa),350-radius*(y*cb-rear*sb),y*sb+rear*cb];
    }
    ctx.clearRect(0,0,700,700);ctx.save();
    ctx.shadowBlur=night?46:32;ctx.shadowColor=night?'#ec854f99':'#11588c77';
    circle(350,350,R,globeGrad);ctx.restore();
    ctx.strokeStyle='#ffca8d';ctx.lineWidth=1.2;ctx.stroke();
    ctx.save();ctx.clip();
    ctx.strokeStyle='#8ac8e72c';ctx.lineWidth=.9;
    for(let ring=-75;ring<=90;ring+=15){
      for(const vertical of [true,false]){
        ctx.beginPath();let pen=false;
        for(let m=-180;m<=180;m+=3){
          const [x,y,z]=project(vertical?point(ring,m):point(m,ring));
          if(z<0){pen=false;continue}
          if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y);
          pen=true;
        }
        ctx.stroke();
      }
    }
    ctx.fillStyle='#92d7cd';
    for(let i=0;i<points.length;i++){
      const p=points[i],r=p[2]*ca+p[0]*sa,z=p[1]*sb+r*cb;
      if(z<=0)continue;
      const x=350+R*(p[0]*ca-p[2]*sa),y=350-R*(p[1]*cb-r*sb);
      const size=1.1+z*1.65;
      ctx.fillRect(x-size/2,y-size/2,size,size);
    }
    ctx.restore();
    for(const pin of pins){
      const [px,py,pz]=project(pin);
      if(pz>.05)circle(px,py,3.4,'#ffac55');
    }
    const from=point(origin[1],origin[2]),via=point(stop[1],stop[2]),to=point(destination[1],destination[2]);
    function route(t){
      const leg=t<.5?0:1,u=2*t-leg;
      const a=leg?via:from,b=leg?to:via;
      const v=a.map((n,i)=>n*(1-u)+b[i]*u);
      const [x,y,z]=project(v,R/Math.hypot(...v));
      const curve=Math.sin(pi*u)*22;
      return [x+(leg?curve:-curve),y-curve*.45,z];
    }
    ctx.beginPath();let pen=false;
    for(let i=0;i<=90;i++){
      const [x,y,z]=route(i/90);if(z<=0){pen=false;continue}
      if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y);pen=true;
    }
    ctx.lineWidth=3;ctx.strokeStyle='#ffb364';ctx.stroke();
    const elapsed=(nowT-start)%7;
    const travel=paused?.74:elapsed<3?elapsed/6:elapsed<3.6?.5:Math.min(1,(elapsed-.6)/6);
    const [x,y,z]=route(travel),[x1,y1]=route(travel+.01);
    if(z>0){
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y1-y,x1-x));
      ctx.fillStyle='#fffbdf';ctx.shadowColor='#ffad4c';ctx.shadowBlur=16;
      ctx.fill(new Path2D('M16 0 L10 3 L3 3 L-5 15 L-8 15 L-5 3 L-12 2 L-16 6 L-18 6 L-16 0 L-18 -6 L-16 -6 L-12 -2 L-5 -3 L-8 -15 L-5 -15 L3 -3 L10 -3 Z'));ctx.restore();
    }
    [origin,stop,destination].forEach((city,i)=>{
      const [x,y,z]=project([from,via,to][i]);
      if(z<0)return;
      const c=['#ffb15f','#ffde76','#6dffce'][i];
      circle(x,y,14+4*Math.sin(nowT*3),c+'59');circle(x,y,7,c);circle(x,y,3,'white');
      ctx.font='bold 19px DM, sans-serif';
      const name=i===1?airlines[options[origin[3]][option]][1]:i===2?(zh?'桃園':'Taoyuan'):city[0],w=ctx.measureText(name).width+22;
      const tx=Math.max(4,Math.min(696-w,x+[-w-9,-w/2,10][i])),ty=Math.min(664,y+(i===2?-37:15));
      ctx.beginPath();ctx.roundRect(tx,ty,w,33,14);ctx.fillStyle='#061425ec';ctx.fill();
      ctx.fillStyle='#fffbeb';ctx.fillText(name,tx+11,ty+23);
    });
    if(journey>.12){
      const [x,y,z]=project(point(120.68,24.12));
      if(z>0){
        ctx.save();ctx.globalAlpha=Math.min(1,journey*2);
        circle(x,y,12+journey*36,'#76f9df44');circle(x,y,7,'#76f9df');
        ctx.fillStyle='#071729';ctx.fillRect(x-44,y+14,88,28);
        ctx.font='bold 17px DM,sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center';
        ctx.fillText(zh?'中興大學':'NCHU',x,y+34);ctx.restore();
      }
    }
    ctx.save();ctx.translate(350,350);ctx.rotate(-.38);
    ctx.beginPath();ctx.ellipse(0,0,337,302,0,0,pi*2);ctx.strokeStyle=night?'#ffb26e70':'#a8492666';ctx.lineWidth=1.4;ctx.stroke();
    circle(Math.cos(nowT*.32)*337,Math.sin(nowT*.32)*302,5,'#ff9e48');ctx.restore();
  }
  let landed=false;
  function frame(now){
    raf=requestAnimationFrame(frame);
    if(now-last<33)return;
    nowT+=Math.min(50,now-last)*.001;last=now;
    if(!stopped&&!drag&&!manual&&nowT-start>=7&&!controls.matches(':hover')&&!connection.matches(':hover')&&!schedule.matches(':hover,:focus')){
      showAirport(cities[(cities.indexOf(origin)+1)%cities.length]);
    }
    const atAirport=(nowT-start)%7>=6.6;
    if(atAirport&&!landed)document.dispatchEvent(new Event('isa-landed'));
    landed=atAirport;
    render();
  }
  function sync(){
    cancelAnimationFrame(raf);render();
    if(!paused&&visible&&!document.hidden&&!document.querySelector('dialog[open]'))raf=requestAnimationFrame(frame);
  }
  canvas.onpointerdown=e=>{
    if(e.isPrimary){canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
  };
  canvas.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    manual=true;yaw=drag[2]-(e.clientX-drag[0])*120/canvas.clientWidth;
    pitch=Math.max(-70,Math.min(70,drag[3]+(e.clientY-drag[1])*.22));render();
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onkeydown=e=>{
    if(e.key==='Home'){e.preventDefault();reset();return}
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();manual=true;
    yaw+=e.key==='ArrowLeft'?-9:e.key==='ArrowRight'?9:0;
    pitch=Math.max(-70,Math.min(70,pitch+(e.key==='ArrowUp'?8:e.key==='ArrowDown'?-8:0)));render();
  };
  const observer=new MutationObserver(sync);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.querySelectorAll('dialog').forEach(d=>observer.observe(d,{attributes:true,attributeFilter:['open']}));
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('motionchange',sync);
  sync();
  const phrases=[['hi','Namaste'],['ta','வணக்கம்'],['te','నమస్కారం'],['pa','ਸਤ ਸ੍ਰੀ ਅਕਾਲ'],['gu','કેમ છો'],['kn','ನಮಸ್ಕಾರ'],['zh-Hant','你好'],['ml','നമസ്കാരം'],['bn','নমস্কার']];
  const word=document.querySelector('.salute b');let idx=0;
  setInterval(()=>{
    if(!visible||paused||document.hidden)return;
    idx=(idx+1)%phrases.length;[word.lang,word.textContent]=phrases[idx];
    word.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],480);
  },3500);
  const stats=document.querySelector('.facts');
  new IntersectionObserver(([entry],io)=>{
    if(!entry.isIntersecting)return;
    io.disconnect();if(paused)return;
    stats.querySelectorAll('b').forEach(b=>{
      const value=Number(b.textContent),start=performance.now();
      function count(now){const t=paused?1:Math.min(1,Math.max(0,(now-start)/1100));b.textContent=Math.round(value*(1-(1-t)**3));if(t<1)requestAnimationFrame(count)}
      requestAnimationFrame(count);
    });
  }).observe(stats);
})();