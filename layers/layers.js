var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_POI_1 = new ol.format.GeoJSON();
var features_POI_1 = format_POI_1.readFeatures(json_POI_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POI_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POI_1.addFeatures(features_POI_1);
var lyr_POI_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POI_1, 
                style: style_POI_1,
                popuplayertitle: 'POI',
                interactive: true,
                title: '<img src="styles/legend/POI_1.png" /> POI'
            });

lyr_OSMStandard_0.setVisible(true);lyr_POI_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_POI_1];
lyr_POI_1.set('fieldAliases', {'WADMPR': 'WADMPR', 'Gambar RA': 'Gambar RA', 'Budaya_38_Provinsi_Indonesia_Tarian Adat': 'Budaya_38_Provinsi_Indonesia_Tarian Adat', 'Budaya_38_Provinsi_Indonesia_Pakaian Adat': 'Budaya_38_Provinsi_Indonesia_Pakaian Adat', 'Budaya_38_Provinsi_Indonesia_Rumah Adat': 'Budaya_38_Provinsi_Indonesia_Rumah Adat', });
lyr_POI_1.set('fieldImages', {'WADMPR': 'TextEdit', 'Gambar RA': 'ExternalResource', 'Budaya_38_Provinsi_Indonesia_Tarian Adat': 'TextEdit', 'Budaya_38_Provinsi_Indonesia_Pakaian Adat': 'TextEdit', 'Budaya_38_Provinsi_Indonesia_Rumah Adat': 'TextEdit', });
lyr_POI_1.set('fieldLabels', {'WADMPR': 'no label', 'Gambar RA': 'no label', 'Budaya_38_Provinsi_Indonesia_Tarian Adat': 'no label', 'Budaya_38_Provinsi_Indonesia_Pakaian Adat': 'no label', 'Budaya_38_Provinsi_Indonesia_Rumah Adat': 'no label', });
lyr_POI_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});