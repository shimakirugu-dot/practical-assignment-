var wms_layers = [];

var format_Huye_district_0 = new ol.format.GeoJSON();
var features_Huye_district_0 = format_Huye_district_0.readFeatures(json_Huye_district_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Huye_district_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Huye_district_0.addFeatures(features_Huye_district_0);
var lyr_Huye_district_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Huye_district_0, 
                style: style_Huye_district_0,
                popuplayertitle: 'Huye_district',
                interactive: true,
                title: '<img src="styles/legend/Huye_district_0.png" /> Huye_district'
            });
var format_proposedroad_1 = new ol.format.GeoJSON();
var features_proposedroad_1 = format_proposedroad_1.readFeatures(json_proposedroad_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_proposedroad_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proposedroad_1.addFeatures(features_proposedroad_1);
var lyr_proposedroad_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proposedroad_1, 
                style: style_proposedroad_1,
                popuplayertitle: 'proposedroad',
                interactive: true,
                title: '<img src="styles/legend/proposedroad_1.png" /> proposedroad'
            });
var format_proposedhealthfaciities_2 = new ol.format.GeoJSON();
var features_proposedhealthfaciities_2 = format_proposedhealthfaciities_2.readFeatures(json_proposedhealthfaciities_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_proposedhealthfaciities_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_proposedhealthfaciities_2.addFeatures(features_proposedhealthfaciities_2);
var lyr_proposedhealthfaciities_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_proposedhealthfaciities_2, 
                style: style_proposedhealthfaciities_2,
                popuplayertitle: 'proposedhealthfaciities',
                interactive: true,
                title: '<img src="styles/legend/proposedhealthfaciities_2.png" /> proposedhealthfaciities'
            });
var format_Exist_roads_3 = new ol.format.GeoJSON();
var features_Exist_roads_3 = format_Exist_roads_3.readFeatures(json_Exist_roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exist_roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exist_roads_3.addFeatures(features_Exist_roads_3);
var lyr_Exist_roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exist_roads_3, 
                style: style_Exist_roads_3,
                popuplayertitle: 'Exist_roads',
                interactive: true,
                title: '<img src="styles/legend/Exist_roads_3.png" /> Exist_roads'
            });
var format_exist_health_facilities_4 = new ol.format.GeoJSON();
var features_exist_health_facilities_4 = format_exist_health_facilities_4.readFeatures(json_exist_health_facilities_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_exist_health_facilities_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_exist_health_facilities_4.addFeatures(features_exist_health_facilities_4);
var lyr_exist_health_facilities_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_exist_health_facilities_4, 
                style: style_exist_health_facilities_4,
                popuplayertitle: 'exist_health_facilities',
                interactive: true,
                title: '<img src="styles/legend/exist_health_facilities_4.png" /> exist_health_facilities'
            });

lyr_Huye_district_0.setVisible(true);lyr_proposedroad_1.setVisible(true);lyr_proposedhealthfaciities_2.setVisible(true);lyr_Exist_roads_3.setVisible(true);lyr_exist_health_facilities_4.setVisible(true);
var layersList = [lyr_Huye_district_0,lyr_proposedroad_1,lyr_proposedhealthfaciities_2,lyr_Exist_roads_3,lyr_exist_health_facilities_4];
lyr_Huye_district_0.set('fieldAliases', {'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_proposedroad_1.set('fieldAliases', {'SHAPE_Leng': 'SHAPE_Leng', });
lyr_proposedhealthfaciities_2.set('fieldAliases', {'Id': 'Id', });
lyr_Exist_roads_3.set('fieldAliases', {'SHAPE_Leng': 'SHAPE_Leng', });
lyr_exist_health_facilities_4.set('fieldAliases', {'Id': 'Id', });
lyr_Huye_district_0.set('fieldImages', {'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_proposedroad_1.set('fieldImages', {'SHAPE_Leng': '', });
lyr_proposedhealthfaciities_2.set('fieldImages', {'Id': '', });
lyr_Exist_roads_3.set('fieldImages', {'SHAPE_Leng': '', });
lyr_exist_health_facilities_4.set('fieldImages', {'Id': '', });
lyr_Huye_district_0.set('fieldLabels', {'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_proposedroad_1.set('fieldLabels', {'SHAPE_Leng': 'no label', });
lyr_proposedhealthfaciities_2.set('fieldLabels', {'Id': 'no label', });
lyr_Exist_roads_3.set('fieldLabels', {'SHAPE_Leng': 'no label', });
lyr_exist_health_facilities_4.set('fieldLabels', {'Id': 'no label', });
lyr_exist_health_facilities_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});