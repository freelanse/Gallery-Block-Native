import { registerBlockType } from '@wordpress/blocks';
import { RichText, MediaUpload, MediaUploadCheck, InspectorControls } from '@wordpress/block-editor';
import { Button, PanelBody } from '@wordpress/components';
import { Fragment } from '@wordpress/element';

registerBlockType('gallery-block-native/gallery-block', {
    title: 'Галерея работ',
    icon: 'images-alt2',
    category: 'layout',
    attributes: {
        title: { type: 'string', default: 'Галерея работ по антикоррозийной обработке кузова' },
        description: {
            type: 'string',
            default: 'Посмотрите на примеры наших работ по антикоррозийной обработке кузова. Каждое изображение демонстрирует качество и внимание к деталям, которые мы обеспечиваем для каждого клиента.'
        },
        images: {
            type: 'array',
            default: [],
            source: 'query',
            selector: '.masonryItem',
            query: {
                id: { type: 'number', source: 'attribute', selector: 'img', attribute: 'data-id' },
                url: { type: 'string', source: 'attribute', selector: 'img', attribute: 'src' },
                alt: { type: 'string', source: 'attribute', selector: 'img', attribute: 'alt' }
            }
        }
    },

    edit: ( { attributes, setAttributes } ) => {
        const { title, description, images } = attributes;

        const onSelectImages = ( newImages ) => {
            setAttributes( {
                images: newImages.map( img => ({
                    id: img.id,
                    url: img.url,
                    alt: img.alt
                }))
            } );
        };

        return (
            <section className="section gallery-section">
                <RichText
                    tagName="h3"
                    className="title"
                    value={ title }
                    onChange={ ( value ) => setAttributes( { title: value } ) }
                />
                <RichText
                    tagName="p"
                    className="hero__descr"
                    value={ description }
                    onChange={ ( value ) => setAttributes( { description: value } ) }
                />

                <div className="masonry" style={{ columns:'4', columnGap:'20px', padding:'20px' }}>
                    { images.map( ( img ) => (
                        <div key={ img.id } className="masonryItem"
                             style={{ breakInside:'avoid', marginBottom:'20px', borderRadius:'8px',
                                 boxShadow:'0 4px 8px rgba(0,0,0,0.1)', overflow:'hidden' }}>
                            <img src={ img.url } alt={ img.alt || '' } style={{ width:'100%', height:'auto', display:'block' }} />
                        </div>
                    ) ) }
                </div>

                <InspectorControls>
                    <PanelBody title="Изображения галереи">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectImages }
                                allowedTypes={ [ 'image' ] }
                                multiple
                                gallery
                                value={ images.map( img => img.id ) }
                                render={ ( { open } ) => (
                                    <Button onClick={ open } isPrimary>
                                        Выбрать изображения
                                    </Button>
                                ) }
                            />
                        </MediaUploadCheck>
                    </PanelBody>
                </InspectorControls>
            </section>
        );
    },

    save: ( { attributes } ) => {
        const { title, description, images } = attributes;

        return (
            <section className="section gallery-section">
                <h3 className="title">{ title }</h3>
                <p className="hero__descr" style={{ maxWidth:'100%' }}>{ description }</p>

                <div className="masonry masonryActive" id="masonry"
                     style={{ columns:'4', columnGap:'20px', padding:'20px' }}>
                    { images.map( img => (
                        <div key={ img.id } className="masonryItem"
                             style={{ width:'100%', breakInside:'avoid', marginBottom:'20px',
                                 borderRadius:'8px', boxShadow:'0 4px 8px rgba(0,0,0,0.1)',
                                 overflow:'hidden' }}>
                            <a href={ img.url } data-lightbox="Gallery-Антикор кузова"
                               data-title="OOO «Дэтюн-авто» - Антикор кузова">
                                <img src={ img.url } alt={ img.alt || '' }
                                     className="masonryImage"
                                     style={{ width:'100%', height:'auto', display:'block' }} />
                            </a>
                        </div>
                    ) ) }
                </div>
            </section>
        );
    }
});

